// Bundle only the shared remote controls. TV never needs the editor, cloud
// credentials or a CDN. Preact renders the same JSX as the web React build.
const path = require('node:path')
const { buildSync } = require('esbuild')
const base = path.resolve(__dirname, '../..')
const nodeModules = path.dirname(path.dirname(require.resolve('preact/package.json')))
const result = buildSync({
  absWorkingDir: base,
  entryPoints: ['labs/android-tv/remote/host.tsx'],
  outfile: path.resolve(process.argv[2], 'remote.js'),
  bundle: true, minify: true, metafile: true, format: 'iife', target: 'chrome80',
  jsx: 'automatic', jsxImportSource: 'preact', nodePaths: [nodeModules],
  alias: { react: 'preact/compat', 'react-dom': 'preact/compat' },
  define: { 'process.env.NODE_ENV': '"production"' },
})
require('./live/build.cjs').build(process.argv[2]).catch(error => { console.error(error); process.exitCode = 1 })
const sources = Object.keys(result.metafile.inputs)
if (sources.some(name => /supabase|src\/pages\/editor\/|src\/lib\/transport\//i.test(name))) {
  throw Error('A cloud-only dependency reached the TV build')
}
for (const part of ['RemoteParts.tsx', 'Dock.tsx', 'AdmOverlay.tsx', 'remote.css', 'SecretAnswer.tsx']) {
  if (!sources.some(name => name.endsWith('/' + part))) throw Error('Missing common remote component ' + part)
}
console.log('TV phone controls compiled from shared web sources', Object.values(result.metafile.outputs).map(file => file.bytes))
