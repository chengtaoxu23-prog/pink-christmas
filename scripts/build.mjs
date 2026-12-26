import { build } from 'esbuild';
import { cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = path.join(root, 'docs');
const assets = path.join(docs, 'assets');
const gesture = path.join(assets, 'gesture');

async function copyIfExists(from, to) {
  if (!existsSync(from)) return false;
  await cp(from, to, { recursive: true });
  return true;
}

async function main() {
  await rm(docs, { recursive: true, force: true });
  await mkdir(assets, { recursive: true });
  await mkdir(gesture, { recursive: true });

  await build({
    absWorkingDir: root,
    entryPoints: {
      app: 'src/main.js',
      maker: 'src/maker.js',
    },
    bundle: true,
    format: 'esm',
    target: ['es2020'],
    minify: true,
    splitting: true,
    outdir: assets,
    entryNames: '[name]',
    chunkNames: 'chunks/[name]-[hash]',
    assetNames: '[name]-[hash]',
    loader: {
      '.woff2': 'file',
      '.woff': 'file',
      '.ttf': 'file',
      '.svg': 'file',
      '.png': 'file',
      '.jpg': 'file',
      '.jpeg': 'file',
      '.webp': 'file',
    },
    define: { 'process.env.NODE_ENV': '"production"' },
    legalComments: 'none',
    logLevel: 'info',
  });

  for (const file of ['index.html', 'maker.html', 'favicon.svg', 'og.jpg', 'robots.txt']) {
    await copyIfExists(path.join(root, file), path.join(docs, file));
  }

  await cp(path.join(root,'assets','cities'),path.join(assets,'cities'),{recursive:true});
  const gestureSource = path.join(root, 'assets', 'gesture');
  for (const file of ['vision_bundle.mjs', 'gesture_recognizer.task']) {
    await copyIfExists(path.join(gestureSource, file), path.join(gesture, file));
  }
  await copyIfExists(path.join(gestureSource, 'wasm'), path.join(gesture, 'wasm'));
  await copyIfExists(path.join(root, 'third-party'), path.join(docs, 'third-party'));

  // Report what was produced so the deploy log is auditable.
  await import('./star.mjs');
  const output = await readdir(assets);
  const total = async (dir) => {
    let sum = 0;
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) sum += await total(full);
      else sum += (await stat(full)).size;
    }
    return sum;
  };
  console.log(`\nBuilt docs/assets: ${output.join(', ')}`);
  console.log(`Total deploy size: ${(await total(docs) / (1024 * 1024)).toFixed(2)} MB`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
