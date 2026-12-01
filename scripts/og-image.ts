import { existsSync, readdirSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

const homeCache = path.join(homedir(), ".cache", "puppeteer");
const configured = process.env.PUPPETEER_CACHE_DIR;
const hasChrome = (dir: string) => {
    const chrome = path.join(dir, "chrome");
    return existsSync(chrome) && readdirSync(chrome).length > 0;
};
if (!configured || !hasChrome(configured)) {
    process.env.PUPPETEER_CACHE_DIR = homeCache;
}

const { default: puppeteer } = await import("puppeteer");

const logo = (await readFile(path.resolve("public/assets/img/logo-light.png"))).toString("base64");

const html = `<!doctype html>
<html>
  <head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700&display=swap" />
  </head>
  <body style="margin:0;width:1200px;height:630px;background:#000;color:#f7f6f1;font-family:Manrope,sans-serif;">
    <div style="box-sizing:border-box;height:630px;padding:78px 84px;display:flex;flex-direction:column;justify-content:center;">
      <img alt="Arcle" src="data:image/png;base64,${logo}" style="height:78px;width:auto;object-fit:contain;object-position:left center;" />
      <div style="width:96px;height:6px;background:#236BFF;margin:36px 0 28px;"></div>
      <div style="font-size:64px;font-weight:700;letter-spacing:-0.045em;line-height:1.02;max-width:920px;">Digital marketing agency in India</div>
      <div style="margin-top:24px;font-size:28px;font-weight:500;line-height:1.35;color:rgba(247,246,241,0.78);max-width:760px;">Performance marketing, SEO, social, websites and apps.</div>
    </div>
  </body>
</html>`;

const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 20000 });
    await Promise.race([
        page.evaluate(() => document.fonts.ready),
        new Promise((resolve) => setTimeout(resolve, 4000)),
    ]);
    const image = await page.screenshot({ type: "jpeg", quality: 82, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    const target = path.resolve("public/og.jpg");
    await writeFile(target, image);
    console.log(`Wrote ${target}`);
} finally {
    await browser.close();
}
