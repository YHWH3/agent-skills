// Responsive + theme + accessibility matrix.
// usage: node matrix.cjs URL [themeButtonSelector=#theme] [columnSelector=main .inner]
// needs: playwright, @axe-core/playwright (set NODE_PATH to where they're installed)
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const [url, themeSel = '#theme', colSel = 'main .inner'] = process.argv.slice(2);
if (!url) { console.error('usage: node matrix.cjs URL [themeButtonSelector] [columnSelector]'); process.exit(1); }
const sizes = [[360,780,1],[390,844,1],[430,932,1],[768,1024,0],[1024,768,0],[1280,800,0],[1440,900,0],[1920,1080,0],[2560,1440,0]];
const axeAt = [390, 1280, 1920];
(async () => {
  const b = await chromium.launch(); let fail = 0;
  for (const [w, h, touch] of sizes) for (const theme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: 'dark', hasTouch: !!touch, isMobile: !!touch });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(url, { waitUntil: 'networkidle' });
    const hasToggle = await p.locator(themeSel).count();
    if (theme === 'dark') { if (!hasToggle) { await ctx.close(); continue; } await p.click(themeSel); }
    await p.waitForTimeout(900);
    const m = await p.evaluate(([themeSel, colSel]) => {
      const col = document.querySelector(colSel)?.getBoundingClientRect();
      const t = document.querySelector(themeSel);
      return { over: document.documentElement.scrollWidth - innerWidth,
        left: col ? Math.round(col.left) : null, right: col ? Math.round(innerWidth - col.right) : null,
        theme: document.documentElement.dataset.theme || 'light', pressed: t ? t.getAttribute('aria-pressed') : null };
    }, [themeSel, colSel]);
    let ax = '-';
    if (axeAt.includes(w)) { const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze(); ax = r.violations.map(v => `${v.id}:${v.nodes.length}`).join(',') || '0'; }
    const bad = m.over > 0 || (m.left !== null && Math.abs(m.left - m.right) > 1) || (ax !== '-' && ax !== '0') || errs.length || (theme === 'light' && m.theme !== 'light');
    if (bad) fail++;
    await p.screenshot({ path: `mx-${w}-${theme}.png` });
    console.log(`${bad ? 'FAIL' : 'ok  '} ${String(w).padStart(4)} ${theme.padEnd(5)} overflow=${m.over} margins=${m.left}/${m.right} theme=${m.theme} pressed=${m.pressed} axe=${ax}${errs.length ? ' errors=' + JSON.stringify(errs) : ''}`);
    await ctx.close();
  }
  if (await (async () => { const c = await b.newContext(); const p = await c.newPage(); await p.goto(url); const n = await p.locator(themeSel).count(); await c.close(); return n; })()) {
    const ctx = await b.newContext(); const p = await ctx.newPage(); await p.goto(url);
    await p.click(themeSel); await p.reload(); const a = await p.evaluate(() => document.documentElement.dataset.theme || 'light');
    await p.click(themeSel); await p.reload(); const c = await p.evaluate(() => document.documentElement.dataset.theme || 'light');
    const ok = a === 'dark' && c === 'light'; if (!ok) fail++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} theme persists: after toggle+reload=${a}, after second toggle+reload=${c}`);
    await ctx.close();
  } else console.log('note: no theme toggle found at', themeSel);
  await b.close(); console.log(fail ? `\n${fail} check(s) failed` : '\nall checks passed'); process.exit(fail ? 1 : 0);
})();
