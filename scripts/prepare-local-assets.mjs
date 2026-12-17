import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve('public/vendor');
await rm(root, { recursive: true, force: true });
const ffmpeg = resolve(root, 'ffmpeg');
await mkdir(ffmpeg, { recursive: true });
const core = resolve('node_modules/@ffmpeg/core/dist/esm');
// Workers/Pages allow up to 25 MiB per individual static file.
await cp(resolve(core, 'ffmpeg-core.js'), resolve(ffmpeg, 'ffmpeg-core.js'));
const wasm = await readFile(resolve(core, 'ffmpeg-core.wasm'));
const chunkSize = 16 * 1024 * 1024;
const parts = [];
for (let offset = 0; offset < wasm.length; offset += chunkSize) {
  const part = `core-${parts.length}.bin`;
  await writeFile(resolve(ffmpeg, part), wasm.subarray(offset, offset + chunkSize));
  parts.push(part);
}
await writeFile(resolve(ffmpeg, 'manifest.json'), JSON.stringify({ parts }));
await mkdir(resolve(root, 'monaco'), { recursive: true });
await cp('node_modules/monaco-editor/min/vs', resolve(root, 'monaco/vs'), { recursive: true });
for (const [source, target] of [
  ['node_modules/monaco-editor/LICENSE', 'monaco/LICENSE'],
  ['node_modules/monaco-editor/ThirdPartyNotices.txt', 'monaco/ThirdPartyNotices.txt']
]) {
  await cp(source, resolve(root, target));
}
await writeFile(resolve(ffmpeg, 'SOURCE.txt'), 'FFmpeg.wasm core (GPL-2.0-or-later); source and build scripts: https://github.com/ffmpegwasm/ffmpeg.wasm and https://github.com/FFmpeg/FFmpeg\n');
console.log(`Prepared local FFmpeg (${parts.length} parts) and Monaco Editor assets.`);
