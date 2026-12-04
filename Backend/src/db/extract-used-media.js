import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { prisma } from '../config/db.js';
import { cultureVideos } from './prepare-videos-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../../..');
const MEDIA_ROOT = path.join(ROOT, 'Media');

const SOURCES = [
  { prefix: '/media/prepare/', srcDir: path.join(ROOT, 'Prepare 2e Level 1'), destKey: 'prepare' },
  { prefix: '/media/prepare-l2/', srcDir: path.join(ROOT, 'Prepare 2e Level 2'), destKey: 'prepare-l2' },
  { prefix: '/media/prepare-l3/', srcDir: path.join(ROOT, 'Prepare 2e Level 3'), destKey: 'prepare-l3' },
  { prefix: '/media/prepare-l4/', srcDir: path.join(ROOT, 'Prepare 2e Level 4'), destKey: 'prepare-l4' },
  { prefix: '/media/prepare-l5/', srcDir: path.join(ROOT, 'Prepare 2e Level 5'), destKey: 'prepare-l5' },
];

async function collectReferencedUrls() {
  const [listenings, speakings, words] = await Promise.all([
    prisma.listeningLesson.findMany({ select: { audioUrl: true, items: true } }),
    prisma.speakingLesson.findMany({ select: { practiceItems: true } }),
    prisma.word.findMany({ where: { audioUrl: { not: null } }, select: { audioUrl: true } }),
  ]);

  const urls = new Set();
  const add = (u) => {
    if (typeof u === 'string' && u.startsWith('/media/')) {
      urls.add(decodeURIComponent(u));
    }
  };

  listenings.forEach((l) => {
    add(l.audioUrl);
    if (Array.isArray(l.items)) l.items.forEach((it) => add(it.audioUrl));
  });
  speakings.forEach((s) => {
    if (Array.isArray(s.practiceItems)) s.practiceItems.forEach((it) => add(it.audioUrl));
  });
  words.forEach((w) => add(w.audioUrl));
  cultureVideos.forEach((v) => {
    add(v.videoUrl);
    add(v.subtitleVideoUrl);
  });

  return [...urls];
}

async function main() {
  const urls = await collectReferencedUrls();
  let copied = 0;
  let skipped = 0;
  let missing = 0;
  let totalBytes = 0;

  for (const url of urls) {
    const match = SOURCES.find((s) => url.startsWith(s.prefix));
    if (!match) continue;
    const rel = url.slice(match.prefix.length);
    const srcPath = path.join(match.srcDir, rel);
    const destPath = path.join(MEDIA_ROOT, match.destKey, rel);

    if (!fs.existsSync(srcPath)) {
      missing += 1;
      console.warn('MISSING:', srcPath);
      continue;
    }

    const srcStat = fs.statSync(srcPath);
    totalBytes += srcStat.size;

    if (fs.existsSync(destPath) && fs.statSync(destPath).size === srcStat.size) {
      skipped += 1;
      continue;
    }

    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
    copied += 1;
  }

  console.log({
    referencedFiles: urls.length,
    copied,
    alreadyPresent: skipped,
    missing,
    totalMB: Math.round(totalBytes / (1024 * 1024)),
    outputDir: MEDIA_ROOT,
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
