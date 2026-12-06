// Put many images on one sheet to review them together.
// usage: node contact-sheet.cjs OUT.png COLUMNS img1 img2 ...   (use absolute paths)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const [outArg, cols = 4, ...files] = process.argv.slice(2);
const out = path.resolve(outArg);
const html = `<body style="margin:0;background:#222;font:12px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px">` +
  files.map((f, i) => `<figure style="margin:0"><img src="${'file://' + encodeURI(path.resolve(f))}" style="width:100%;max-height:420px;object-fit:contain;object-position:top;background:#000"><figcaption>${i}: ${path.basename(f)}</figcaption></figure>`).join('') + '</body>';
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  fs.writeFileSync(out + '.html', html); await p.goto('file://' + encodeURI(out + '.html')); await p.waitForTimeout(800);
  await p.screenshot({ path: out, fullPage: true }); fs.unlinkSync(out + '.html'); await b.close(); console.log('wrote', out); })();
