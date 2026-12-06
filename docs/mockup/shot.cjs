// Captures the live homepage at 3520x2200 for the laptop mockup screen (dev overlay hidden, outer page margin cropped).
const { chromium } = require("playwright");
const M = 0; // css px of page margin to crop on every side
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440 + 2 * M, height: 900 + 2 * M }, deviceScaleFactor: 3520 / 1440 });
  await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  await p.addStyleTag({ content: "nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button]{display:none !important}" });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: "screen.png", clip: { x: M, y: M, width: 1440, height: 900 } });
  await b.close();
})();
