// usage: node render-pro.cjs out.png "w=3840&h=2160&yaw=-26&pitch=30&show=laptop"
const { chromium } = require("playwright");
(async () => {
  const q = new URLSearchParams(process.argv[3]);
  const w = +q.get("w") || 3840, h = +q.get("h") || 2160;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await p.goto("file://" + __dirname + "/laptop-pro.html?" + process.argv[3]);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: process.argv[2], omitBackground: true });
  await b.close();
})();
