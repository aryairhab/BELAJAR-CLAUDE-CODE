// usage: node render3d.cjs out.png "yaw=-28&pitch=14&open=15&mode=laptop"
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 6400, height: 4800 }, deviceScaleFactor: 1 });
  await p.goto("file://" + __dirname + "/laptop3d.html?" + process.argv[3]);
  await p.waitForTimeout(800);
  await p.screenshot({ path: process.argv[2], omitBackground: true });
  await b.close();
})();
