// usage: node shot2.cjs <path> <out.png>  -> 3520x2200 capture (1440x900 viewport) with the dev overlay hidden
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 3520 / 1440 });
  await p.goto("http://localhost:3100" + process.argv[2], { waitUntil: "networkidle" });
  await p.addStyleTag({ content: "nextjs-portal, [data-nextjs-toast], [data-nextjs-dev-tools-button]{display:none !important}" });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: process.argv[3] });
  await b.close();
})();
