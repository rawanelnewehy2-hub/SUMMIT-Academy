// node tools/make-standalone.cjs  -> SUMMIT-open-me.html (double-click, needs internet for React + fonts)
const ts = require('typescript'), fs = require('fs')
let defs = ''
for (const m of ['data', 'logo', 'icons', 'router', 'lib', 'Brand', 'fx', 'App', 'main']) {
  const f = (m === 'data' || m === 'logo') ? 'src/data.ts' : `src/${m}.tsx`
  const s = fs.readFileSync(f, 'utf8').replace(/import\.meta\.env\.VITE_FORM_ENDPOINT/g, 'window.SUMMIT_FORM_ENDPOINT').replace(/import '\.\/styles\.css'\n?/, '')
  defs += `"${m}":function(exports,require){${ts.transpileModule(s, { compilerOptions: { jsx: 2, target: 7, module: 1 } }).outputText}\n},`
}
defs += `"assets/summit-logo.png":function(exports){exports.__esModule=true;exports.default="data:image/png;base64,${fs.readFileSync('src/assets/summit-logo.png').toString('base64')}"},`
const js = `var D={${defs}},C={};function req(n){if(n==='react')return React;if(n==='react-dom/client')return ReactDOM;n=n.replace('./','');if(C[n])return C[n].exports;var m=C[n]={exports:{}};D[n](m.exports,req);return m.exports}req('main');`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SUMMIT — Reach Your Highest</title>
<link rel="icon" href="${fs.readFileSync('src/logo.ts','utf8').match(/LOGO_MARK="([^"]+)"/)[1]}"><meta name="description" content="SUMMIT is an online academy for learners worldwide.">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" rel="stylesheet">
<style>${fs.readFileSync('src/styles.css', 'utf8')}</style></head><body><div id="root"></div><noscript>Please enable JavaScript.</noscript>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>${js}</script></body></html>`
fs.writeFileSync('SUMMIT-open-me.html', html); fs.writeFileSync('/tmp/bundle.js', js)
console.log('ok', html.length)
