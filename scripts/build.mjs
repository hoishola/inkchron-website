import { copyFile, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const staging = await mkdtemp(path.join(root, '.build-'));
const files = [
  'index.html', 'style.css', 'script.js',
  'assets/Glossy Blue Ink Clock Icon.png',
  'assets/inkchron-workspace-showcase.webp',
  'assets/inkchron-journal-focus.webp',
  'assets/inkchron-code-notes.webp',
];
try {
  for (const file of files) {
    const destination = path.join(staging, file);
    await mkdir(path.dirname(destination), { recursive: true });
    await copyFile(path.join(root, file), destination);
  }
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
  console.log(`Built ${files.length} static files in dist/`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
