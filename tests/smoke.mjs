import puppeteer from "puppeteer-core";
import fs from "fs";

const url = process.argv[2] || "http://127.0.0.1:8765/index.html";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist"
  ]
});

const page = await browser.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});

async function shot(name, width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: `${outDir}/${name}.png` });
}

await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
await page.waitForSelector("#splashGo");
await page.click("#splashGo");
await page.waitForFunction(() => {
  const out = document.querySelector("#sliceReadout");
  return out && /\d+\/\d+/.test(out.textContent) && window.Viewer && window.Viewer.nv && window.Viewer.nv.volumes && window.Viewer.nv.volumes.length > 0;
}, { timeout: 30000 });

await page.evaluate(() => window.Viewer.setFrac(0.5));
await new Promise((r) => setTimeout(r, 200));
const before = await page.$eval("#sliceReadout", (n) => n.textContent);
await page.mouse.move(520, 420);
await page.mouse.wheel({ deltaY: 480 });
await page.mouse.wheel({ deltaY: 480 });
await new Promise((r) => setTimeout(r, 250));
const after = await page.$eval("#sliceReadout", (n) => n.textContent);
if (before === after) throw new Error("slice did not change on wheel: " + before);
await page.evaluate(() => window.Viewer.setFrac(0.5));

const dims = await page.evaluate(() => {
  const v = window.Viewer.nv.volumes[0];
  return { dims: Array.from(v.dims || []).slice(0, 5), cal: [v.cal_min, v.cal_max] };
});
console.log("volume", JSON.stringify(dims), "slice", before, "->", after);

await shot("desktop-en", 1440, 900);

await page.click("#btnLang");
await page.waitForFunction(() => document.documentElement.dir === "rtl" && document.documentElement.lang === "ar");
await page.evaluate(() => window.Viewer.setFrac(0.5));
const brand = await page.$eval(".brand b", (n) => n.textContent);
if (!brand.includes("الرنين")) throw new Error("Arabic brand missing: " + brand);
await shot("desktop-ar", 1440, 900);

await page.click('[data-mode="cases"]');
await page.waitForSelector('[data-case="lumbar-scroll"]');
await page.click('[data-case="lumbar-scroll"]');
await page.waitForFunction(() => {
  const img = document.querySelector("#stackImg");
  const out = document.querySelector("#sliceReadout");
  return img && !img.hidden && img.naturalWidth > 0 && out && /\/12/.test(out.textContent || "");
}, { timeout: 20000 });
const stackBefore = await page.$eval("#sliceReadout", (n) => n.textContent);
await page.mouse.move(520, 420);
await page.mouse.wheel({ deltaY: 400 });
await new Promise((r) => setTimeout(r, 250));
const stackAfter = await page.$eval("#sliceReadout", (n) => n.textContent);
if (stackBefore === stackAfter) throw new Error("stack slice did not change: " + stackBefore);
console.log("stack", stackBefore, "->", stackAfter);
await shot("desktop-ar-case", 1440, 900);

await page.click("#btnLang");
await page.evaluate(() => window.Viewer.setFrac(0.5));
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await new Promise((r) => setTimeout(r, 500));
await shot("mobile-en", 390, 844);
await page.click("#btnLang");
await new Promise((r) => setTimeout(r, 400));
await shot("mobile-ar", 390, 844);

await page.click("#btnLang");
await page.setViewport({ width: 1440, height: 900 });
await page.click('[data-mode="credits"]');
await page.waitForFunction(() => document.querySelectorAll(".credits tr").length > 4, { timeout: 15000 });
const nc = await page.$eval("footer.disc", (n) => n.textContent);
if (!/non-commercial/i.test(nc) && !/غير تجاري/.test(nc)) throw new Error("non-commercial note missing: " + nc);
await shot("desktop-credits", 1440, 900);
await page.click('[data-mode="view"]');
await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, { timeout: 20000 });
const swReady = await page.evaluate(async () => {
  const reg = await navigator.serviceWorker.ready;
  return !!reg.active;
});
if (!swReady) throw new Error("service worker not active");

await page.setOfflineMode(true);
await page.reload({ waitUntil: "domcontentloaded", timeout: 30000 });
await page.waitForSelector("#splashGo", { timeout: 15000 });
const splashHidden = await page.$eval("#splash", (n) => n.hidden);
if (!splashHidden) await page.click("#splashGo");
await page.waitForFunction(() => {
  const out = document.querySelector("#sliceReadout");
  return out && /\d+\/\d+/.test(out.textContent || "");
}, { timeout: 20000 });
const offlineBrand = await page.$eval(".brand b", (n) => n.textContent);
if (!offlineBrand.includes("MRI")) throw new Error("offline brand missing");
console.log("offline ok", offlineBrand);

if (errors.length) {
  console.log("PAGE ERRORS");
  errors.forEach((e) => console.log(e));
  throw new Error("page errors: " + errors.length);
}
await browser.close();
console.log("smoke passed");
