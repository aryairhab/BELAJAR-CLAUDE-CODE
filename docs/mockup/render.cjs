// Renders laptop.html to a transparent 3840x2400 PNG (needs screen.png from shot.cjs).
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 3840, height: 2400 }, deviceScaleFactor: 1 });
  await p.goto("file://" + __dirname + "/laptop.html");
  await p.waitForTimeout(800);
  await p.screenshot({ path: process.argv[2], omitBackground: true, clip: { x: 0, y: 0, width: 3840, height: 2400 } });
  await b.close();
})();
