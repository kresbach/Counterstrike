// Bündelt das Spiel. „three“, „three/webgpu“ und „three/tsl“ zeigen auf dieselben Quellmodule,
// damit WebGPU- und WebGL-Renderer dieselben Klassen nutzen (keine doppelte Bibliothek).
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const entry = path.join(here, 'three-all.js');
const watch = process.argv.includes('--watch');

const threeAlias = {
  name: 'three-alias',
  setup(b) {
    b.onResolve({ filter: /^three(\/webgpu|\/tsl)?$/ }, () => ({ path: entry }));
  },
};

const opts = {
  entryPoints: [path.join(here, '../src/main.js')],
  bundle: true, minify: !watch, format: 'iife',
  outfile: path.join(here, '../dist/game.js'),
  plugins: [threeAlias], logLevel: 'info',
};
if (watch) await (await esbuild.context(opts)).watch();
else await esbuild.build(opts);
