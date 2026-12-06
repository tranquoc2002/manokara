const path = require('node:path');
const { buildSync } = require('esbuild');
const root = path.resolve(__dirname, '..');
// Standalone OBS renderer: bundles the MIT @vysmo/text preset catalog with the
// original Manokara Motion layouts and particle layer.
buildSync({
  entryPoints: [path.join(root, 'src/renderers/motion.js')],
  outfile: path.join(root, 'outputs/manokara-motion.js'),
  bundle: true, format: 'iife', target: 'es2020', charset: 'utf8', minify: true, legalComments: 'none',
  banner: { js: '/* Generated from src/renderers/motion.js. Includes @vysmo/text, @vysmo/animations and @vysmo/easings (MIT, see /sources/VYSMO-LICENSE.txt). */' }
});
