/**
 * Kéo dữ liệu thật từ Free Dictionary API (https://api.dictionaryapi.dev)
 * cho toàn bộ từ trong `content-data.js`: IPA chuẩn, định nghĩa tiếng Anh,
 * câu ví dụ thật (nếu thiếu) và URL file audio phát âm (.mp3).
 *
 * Kết quả được lưu vào `src/db/vocab-enriched.json` để `seed.js` dùng lại offline.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { topics } from './content-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, 'vocab-enriched.json');

const POS_MAP = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  phr: 'phrase',
};

function pickAudio(phonetics = []) {
  // Ưu tiên giọng Mỹ (-us) hoặc Anh (-uk), sau đó bất kỳ file audio hợp lệ nào
  const withAudio = phonetics.filter((p) => p.audio && p.audio.startsWith('http'));
  return (
    withAudio.find((p) => p.audio.includes('-us.'))?.audio ||
    withAudio.find((p) => p.audio.includes('-uk.'))?.audio ||
    withAudio[0]?.audio ||
    null
  );
}

function pickIpa(entry) {
  return entry.phonetic || entry.phonetics?.find((p) => p.text)?.text || null;
}

function pickDefinition(entry, posShort) {
  const want = POS_MAP[posShort];
  const meaning = (want && entry.meanings?.find((m) => m.partOfSpeech === want)) || entry.meanings?.[0];
  const def = meaning?.definitions?.find((d) => d.example) || meaning?.definitions?.[0];
  return {
    definitionEn: def?.definition || null,
    apiExample: def?.example || null,
  };
}

async function fetchWord(term, pos) {
  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(term)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url);
    if (res.status === 404) return null;
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${term}`);
    const data = await res.json();
    const entry = Array.isArray(data) ? data[0] : null;
    if (!entry) return null;
    return {
      ipa: pickIpa(entry),
      audioUrl: pickAudio(entry.phonetics),
      ...pickDefinition(entry, pos),
    };
  }
  return null;
}

async function main() {
  let cache = {};
  try {
    cache = JSON.parse(await fs.readFile(OUT_FILE, 'utf-8'));
  } catch {
    /* file chưa tồn tại */
  }

  const allWords = topics.flatMap((t) => t.words);
  let fetched = 0;
  let audioHits = 0;

  for (const [term, pos] of allWords) {
    const key = `${term}::${pos}`;
    if (cache[key]?.ipa) {
      if (cache[key].audioUrl) audioHits++;
      continue;
    }
    try {
      const info = await fetchWord(term, pos);
      if (info) {
        cache[key] = info;
        fetched++;
        if (info.audioUrl) audioHits++;
        console.log(`✓ ${term} (${pos}) -> ${info.ipa || 'no-ipa'} | audio: ${info.audioUrl ? 'yes' : 'no'}`);
      } else {
        console.log(`• ${term}: không có trên dictionaryapi.dev`);
      }
    } catch (err) {
      console.warn(`✗ ${term}: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, 180));
  }

  await fs.writeFile(OUT_FILE, JSON.stringify(cache, null, 2) + '\n', 'utf-8');
  console.log(`\nHoàn tất: ${Object.keys(cache).length}/${allWords.length} từ có dữ liệu thật (${audioHits} từ có audio), mới lấy thêm ${fetched} từ -> ${OUT_FILE}`);
}

main();
