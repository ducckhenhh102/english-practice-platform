import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEDIA_ROOT = path.resolve(__dirname, '../../../Media');

function findBinary(name) {
  const probe = spawnSync(name, ['-version'], { stdio: 'ignore' });
  if (probe.status === 0) return name;

  const wingetDir = path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages');
  if (fs.existsSync(wingetDir)) {
    const stack = [wingetDir];
    while (stack.length) {
      const dir = stack.pop();
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) stack.push(full);
        else if (ent.name.toLowerCase() === `${name}.exe`) return full;
      }
    }
  }
  throw new Error(`Không tìm thấy ${name}. Hãy cài đặt FFmpeg trước.`);
}

function walkMp4(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkMp4(full, out);
    else if (ent.name.toLowerCase().endsWith('.mp4') && !ent.name.endsWith('.tmp.mp4')) {
      out.push(full);
    }
  }
  return out.sort();
}

function isValidVideo(ffprobe, filePath) {
  try {
    const out = execFileSync(ffprobe, [
      '-v', 'error',
      '-select_streams', 'v:0',
      '-show_entries', 'stream=codec_name,height,duration',
      '-of', 'json',
      filePath,
    ], { encoding: 'utf8' });
    const parsed = JSON.parse(out);
    const stream = parsed.streams?.[0];
    return Boolean(stream && stream.codec_name === 'h264');
  } catch {
    return false;
  }
}

function parseArg(prefix) {
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : null;
}

function main() {
  const ffmpeg = findBinary('ffmpeg');
  const ffprobe = findBinary('ffprobe');
  const limit = Number(parseArg('--limit=') || 0);
  const crf = String(parseArg('--crf=') || '27');
  const preset = String(parseArg('--preset=') || 'fast');

  const files = walkMp4(MEDIA_ROOT);
  const targets = limit > 0 ? files.slice(0, limit) : files;
  if (!targets.length) {
    console.log('Không tìm thấy file .mp4 nào trong', MEDIA_ROOT);
    return;
  }

  let beforeTotal = 0;
  let afterTotal = 0;
  let compressedCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < targets.length; i += 1) {
    const src = targets[i];
    const tmp = src.replace(/\.mp4$/i, '.tmp.mp4');
    const origSize = fs.statSync(src).size;
    beforeTotal += origSize;

    // Bỏ qua nếu file đã nhẹ (< 15 MB và đã ở độ cao <= 720p)
    try {
      const probeJson = JSON.parse(execFileSync(ffprobe, [
        '-v', 'error', '-select_streams', 'v:0',
        '-show_entries', 'stream=codec_name,height,bit_rate', '-of', 'json', src,
      ], { encoding: 'utf8' }));
      const s = probeJson.streams?.[0];
      if (s?.codec_name === 'h264' && Number(s.height) <= 720 && Number(s.bit_rate) > 0 && Number(s.bit_rate) <= 1_400_000) {
        afterTotal += origSize;
        skippedCount += 1;
        console.log(`[${i + 1}/${targets.length}] Bỏ qua (đã tối ưu): ${path.basename(src)} (${Math.round(origSize / 1048576)} MB)`);
        continue;
      }
    } catch {
      // vẫn thử nén nếu không đọc được bitrate
    }

    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);

    const res = spawnSync(ffmpeg, [
      '-y', '-v', 'error',
      '-i', src,
      '-vf', "scale=-2:'min(720,ih)'",
      '-c:v', 'libx264',
      '-preset', preset,
      '-crf', crf,
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '128k',
      '-movflags', '+faststart',
      tmp,
    ], { stdio: 'inherit' });

    if (res.status !== 0 || !fs.existsSync(tmp)) {
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
      afterTotal += origSize;
      console.error(`[${i + 1}/${targets.length}] Lỗi khi nén ${path.basename(src)}, giữ nguyên file gốc.`);
      continue;
    }

    const newSize = fs.statSync(tmp).size;
    if (newSize > 10000 && newSize < origSize && isValidVideo(ffprobe, tmp)) {
      fs.unlinkSync(src);
      fs.renameSync(tmp, src);
      afterTotal += newSize;
      compressedCount += 1;
      const savedPct = Math.round(((origSize - newSize) / origSize) * 100);
      console.log(`[${i + 1}/${targets.length}] ${path.basename(src)}: ${Math.round(origSize / 1048576)} MB -> ${Math.round(newSize / 1048576)} MB (-${savedPct}%)`);
    } else {
      fs.unlinkSync(tmp);
      afterTotal += origSize;
      skippedCount += 1;
      console.log(`[${i + 1}/${targets.length}] Giữ nguyên bản gốc: ${path.basename(src)}`);
    }
  }

  console.log({
    processed: targets.length,
    compressedCount,
    skippedCount,
    beforeMB: Math.round(beforeTotal / 1048576),
    afterMB: Math.round(afterTotal / 1048576),
    savedMB: Math.round((beforeTotal - afterTotal) / 1048576),
  });
}

main();
