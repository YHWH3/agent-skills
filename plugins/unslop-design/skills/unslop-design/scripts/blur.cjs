// Blur rectangles (logos, names, emails) in an image.
// usage: node blur.cjs IN.(png|jpg|webp) OUT.png '[[left,top,width,height],...]' [blurPx=14]
// Rects are in the image's own pixels. Zoom in on the output to confirm the text is unreadable.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [inp, out, rectsJson, px = 14] = process.argv.slice(2);
const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }[path.extname(inp).toLowerCase()];
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  const src = `data:${mime};base64,` + fs.readFileSync(inp).toString('base64');
  const data = await p.evaluate(async ([src, rects, px]) => { const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    for (const [l, t, w, h] of rects) { x.save(); x.beginPath(); x.roundRect(l, t, w, h, 6); x.clip(); x.filter = `blur(${px}px)`; x.drawImage(img, 0, 0); x.drawImage(img, 0, 0); x.restore(); }
    return c.toDataURL('image/png'); }, [src, JSON.parse(rectsJson), +px]);
  fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
