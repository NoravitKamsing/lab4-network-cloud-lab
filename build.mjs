import { build } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';

await build({
  entryPoints: ['src/hero.jsx'],
  outfile: 'docs/assets/hero.js',
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  target: 'es2020',
  minify: true,
  legalComments: 'eof',
});

await mkdir('docs/assets/fonts', { recursive: true });
const fontFamilies = [
  { name: 'ibm-plex-mono', subsets: ['latin'], weights: [400, 600] },
  { name: 'ibm-plex-sans-thai', subsets: ['latin', 'thai'], weights: [400, 600, 700] },
];

for (const { name, subsets, weights } of fontFamilies) {
  const source = `node_modules/@fontsource/${name}`;
  await copyFile(`${source}/LICENSE`, `docs/licenses/${name}.txt`);

  for (const subset of subsets) {
    for (const weight of weights) {
      const filename = `${name}-${subset}-${weight}-normal.woff2`;
      await copyFile(`${source}/files/${filename}`, `docs/assets/fonts/${filename}`);
    }
  }
}
