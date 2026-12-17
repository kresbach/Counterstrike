// Bündelt das Spiel. „three“, „three/webgpu“ und „three/tsl“ zeigen auf dieselben Quellmodule,
// damit WebGPU- und WebGL-Renderer dieselben Klassen nutzen (keine doppelte Bibliothek).
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const entry = path.join(here, 'three-all.js');
const watch = process.argv.includes('--watch');

const threeAlias = {
  name: 'three-alias',
  setup(b) {
    b.onResolve({ filter: /^three(\/webgpu|\/tsl)?$/ }, () => ({ path: entry }));
  },
};

// three r170: Tiefentexturen bekommen einen filternden Sampler, den aktuelle WebGPU-Implementierungen
// ablehnen (Sonnenstrahlen/GTAO lesen die Tiefe). Ohne Vergleichsfunktion: nicht filternder Sampler.
const depthSamplerFix = {
  name: 'three-depth-sampler',
  setup(b) {
    b.onLoad({ filter: /WebGPUBindingUtils\.js$/ }, async (args) => {
      let src = await fs.promises.readFile(args.path, 'utf8');
      const from = "sampler.type = 'comparison';\n\n\t\t\t\t\t}";
      if (!src.includes(from)) throw new Error('three-depth-sampler: Stelle nicht gefunden');
      src = src.replace(from, from + " else {\n\n\t\t\t\t\t\tsampler.type = 'non-filtering';\n\n\t\t\t\t\t}");
      return { contents: src, loader: 'js' };
    });
  },
};

// three r170 (TSL): Normal-Mapping ohne Schutz gegen Division durch null -> NaN bei Flächen mit
// konstanten Texturkoordinaten; auf echten GPUs verschmiert das Glühen das zu schwarzen Bildern.
const normalMapFix = {
  name: 'three-normalmap-nan',
  setup(b) {
    b.onLoad({ filter: /NormalMapNode\.js$/ }, async (args) => {
      let src = await fs.promises.readFile(args.path, 'utf8');
      const from = 'const scale = faceDirection.mul( det.inverseSqrt() );';
      if (!src.includes(from)) throw new Error('three-normalmap-nan: Stelle nicht gefunden');
      src = src.replace(from, 'const scale = faceDirection.mul( det.max( 1e-20 ).inverseSqrt() );');
      return { contents: src, loader: 'js' };
    });
  },
};

// Textur-Thread: eigenes kleines Bündel (ohne Renderer), als Text ins Spiel eingebettet und
// dort als Blob-Worker gestartet – so bleibt es eine einzige Skriptdatei.
const workerStub = {
  name: 'three-worker-stub',
  setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(here, 'three-worker-stub.js') })); },
};
const wres = await esbuild.build({
  entryPoints: [path.join(here, '../src/texworker.js')],
  bundle: true, minify: !process.env.NOMIN, format: 'iife', write: false,
  plugins: [workerStub], logLevel: 'warning',
});
const workerSrc = wres.outputFiles[0].text;

const opts = {
  entryPoints: [path.join(here, '../src/main.js')],
  bundle: true, minify: !watch && !process.env.NOMIN, format: 'iife',
  outfile: path.join(here, '../dist/game.js'),
  define: { __TEXWORKER_SRC__: JSON.stringify(workerSrc) },
  plugins: [threeAlias, depthSamplerFix, normalMapFix], logLevel: 'info',
};
if (watch) await (await esbuild.context(opts)).watch();
else await esbuild.build(opts);
