// Capture reference sites and measure a design fingerprint for each.
// usage: node capture-refs.cjs urls.txt OUTDIR
// writes OUTDIR/NN-desktop.png, NN-phone.png, NN-full.png, fingerprints.json, fingerprints.md, sheet.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [list, outDir = 'refs'] = process.argv.slice(2);
if (!list) { console.error('usage: node capture-refs.cjs urls.txt OUTDIR'); process.exit(1); }
const urls = fs.readFileSync(list, 'utf8').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
fs.mkdirSync(outDir, { recursive: true });

function fingerprint() {
  const cs = e => getComputedStyle(e);
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && cs(e).visibility !== 'hidden'; };
  const fam = f => f.split(',')[0].replace(/["']/g, '').trim();
  const all = [...document.querySelectorAll('body *')].filter(vis).slice(0, 4000);
  const leaves = all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
  const firstScreen = leaves.filter(e => e.getBoundingClientRect().top < innerHeight);
  const h1 = [...document.querySelectorAll('h1')].find(vis) ||
    firstScreen.slice().sort((a, b) => parseFloat(cs(b).fontSize) - parseFloat(cs(a).fontSize))[0];
  // body = the font size carrying the most text
  const bySize = {}; leaves.forEach(e => { const k = cs(e).fontSize; bySize[k] = (bySize[k] || 0) + e.textContent.trim().length; });
  const bodySize = Object.entries(bySize).sort((a, b) => b[1] - a[1])[0]?.[0];
  const body = leaves.filter(e => cs(e).fontSize === bodySize).sort((a, b) => b.textContent.length - a.textContent.length)[0] || document.body;
  const small = all.filter(e => e.children.length === 0 && e.textContent.trim().length > 1 && e.textContent.trim().length < 40);
  const eyebrows = small.filter(e => { const s = cs(e); return s.textTransform === 'uppercase' && parseFloat(s.letterSpacing) > 0.5 && parseFloat(s.fontSize) < 15; }).length;
  const mono = small.filter(e => /mono|courier|consolas|menlo/i.test(cs(e).fontFamily)).length;
  const radii = new Set(all.map(e => cs(e).borderTopLeftRadius).filter(r => r !== '0px'));
  const fams = new Set(all.filter(e => e.children.length === 0 && e.textContent.trim()).map(e => fam(cs(e).fontFamily)));
  const count = (prop) => { const m = {}; all.forEach(e => { const v = cs(e)[prop]; if (v && v !== 'rgba(0, 0, 0, 0)') m[v] = (m[v] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const btns = [...document.querySelectorAll('a,button')].filter(vis);
  const accent = count.call(null, 'backgroundColor').map(x => x[0]).find(c => { const [r, g, b] = c.match(/\d+/g).map(Number); return Math.max(r, g, b) - Math.min(r, g, b) > 60; }) || null;
  const widths = all.filter(e => { const r = e.getBoundingClientRect(); return r.width > 400 && r.width < innerWidth - 40 && cs(e).marginLeft === cs(e).marginRight && cs(e).marginLeft !== '0px'; }).map(e => Math.round(e.getBoundingClientRect().width));
  return {
    title: document.title.slice(0, 60),
    headingFont: h1 ? fam(cs(h1).fontFamily) : null,
    h1: h1 ? { px: Math.round(parseFloat(cs(h1).fontSize)), weight: cs(h1).fontWeight, upper: cs(h1).textTransform === 'uppercase', words: h1.textContent.trim().split(/\s+/).length, text: h1.textContent.trim().slice(0, 90) } : null,
    bodyFont: fam(cs(body).fontFamily), bodyPx: Math.round(parseFloat(cs(body).fontSize)), lineHeight: cs(body).lineHeight === 'normal' ? 'normal' : (parseFloat(cs(body).lineHeight) / parseFloat(cs(body).fontSize)).toFixed(2),
    families: fams.size, background: cs(document.body).backgroundColor === 'rgba(0, 0, 0, 0)' ? cs(document.documentElement).backgroundColor : cs(document.body).backgroundColor,
    text: cs(body).color, accent, contentWidth: widths.length ? Math.max(...widths) : null,
    eyebrowLabels: eyebrows, monoLabels: mono, radii: radii.size,
    sections: document.querySelectorAll('section').length, images: document.querySelectorAll('img').length,
    animatesOnLoad: document.getAnimations().length > 0, buttons: btns.length,
  };
}

(async () => {
  const b = await chromium.launch(); const rows = [];
  for (const [i, url] of urls.entries()) {
    const n = String(i + 1).padStart(2, '0');
    try {
      const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' });
      const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => p.waitForTimeout(3000));
      await p.waitForTimeout(1500);
      const fp = await p.evaluate(fingerprint);
      await p.screenshot({ path: path.join(outDir, `${n}-desktop.png`) });
      const h = Math.min(await p.evaluate(() => document.documentElement.scrollHeight), 6000);
      await p.setViewportSize({ width: 1440, height: 900 }); await p.screenshot({ path: path.join(outDir, `${n}-full.png`), clip: { x: 0, y: 0, width: 1440, height: h }, fullPage: true });
      await ctx.close();
      const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      const mp = await m.newPage(); await mp.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {}); await mp.waitForTimeout(1200);
      await mp.screenshot({ path: path.join(outDir, `${n}-phone.png`) }); await m.close();
      rows.push({ n, url, ...fp }); console.log('captured', n, url);
    } catch (e) { console.log('failed', n, url, e.message.split('\n')[0]); rows.push({ n, url, error: e.message.split('\n')[0] }); }
  }
  fs.writeFileSync(path.join(outDir, 'fingerprints.json'), JSON.stringify(rows, null, 1));
  const ok = rows.filter(r => !r.error);
  const col = (label, f) => `| ${label} | ${ok.map(f).join(' | ')} |`;
  const md = [
    `# Reference fingerprints\n`, `| | ${ok.map(r => r.n).join(' | ')} |`, `|---|${ok.map(() => '---').join('|')}|`,
    col('Site', r => new URL(r.url).hostname.replace('www.', '')),
    col('Heading font', r => r.headingFont), col('h1 px / weight', r => r.h1 ? `${r.h1.px} / ${r.h1.weight}${r.h1.upper ? ' UPPER' : ''}` : '-'),
    col('h1 words', r => r.h1?.words ?? '-'), col('Body font', r => r.bodyFont), col('Body px / line-height', r => `${r.bodyPx} / ${r.lineHeight}`),
    col('Type families', r => r.families), col('Background', r => r.background), col('Accent', r => r.accent || '-'),
    col('Content width', r => r.contentWidth || '-'), col('Uppercase eyebrow labels', r => r.eyebrowLabels), col('Monospace labels', r => r.monoLabels),
    col('Border radii used', r => r.radii), col('Sections / images', r => `${r.sections} / ${r.images}`), col('Animates on load', r => r.animatesOnLoad ? 'yes' : 'no'),
    '', 'Medians: ' + ['bodyPx', 'families', 'radii', 'eyebrowLabels'].map(k => { const v = ok.map(r => r[k]).filter(x => typeof x === 'number').sort((a, c) => a - c); return `${k} ${v.length ? v[Math.floor(v.length / 2)] : '-'}`; }).join(', '),
    '', 'Fill in the qualitative rows (hero, imagery, listing, navigation, motion, voice, signature) from the screenshots. See references/research.md.',
  ].join('\n');
  fs.writeFileSync(path.join(outDir, 'fingerprints.md'), md);
  // contact sheet of desktop first screens
  const html = `<body style="margin:0;background:#222;font:13px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px">` +
    ok.map(r => `<figure style="margin:0"><img src="${r.n}-desktop.png" style="width:100%"><figcaption>${r.n} ${new URL(r.url).hostname}</figcaption></figure>`).join('') + '</body>';
  fs.writeFileSync(path.join(outDir, 'sheet.html'), html);
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); await p.goto('file://' + encodeURI(path.resolve(outDir, 'sheet.html'))); await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(outDir, 'sheet.png'), fullPage: true }); fs.unlinkSync(path.join(outDir, 'sheet.html'));
  await b.close(); console.log(`\nwrote ${outDir}/fingerprints.md, fingerprints.json, sheet.png`);
})();
