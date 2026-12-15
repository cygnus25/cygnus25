import { mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";

const BADGE_BASE =
  "https://tryhackme.com/badge/t/399343d6f33073e4f06088186a28bd9067034ee1221f42306bbae2baf913127c31ea43fa99771245afc8b3d885a056f2";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const DIST_DIR = resolve("dist");
mkdirSync(DIST_DIR, { recursive: true });

async function captureTheme(browser, theme) {
  const context = await browser.newContext({
    userAgent: USER_AGENT,
    viewport: { width: 800, height: 400 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const networkIssues = [];
  const consoleErrors = [];
  page.on("response", (res) => {
    if (res.status() >= 400 && res.url().includes("tryhackme.com")) {
      networkIssues.push(`${res.status()} ${res.url()}`);
    }
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      background: transparent;
    }
    #badge-wrap {
      display: inline-block;
      filter: grayscale(100%) contrast(1.06);
    }
  </style>
</head>
<body>
  <div id="badge-wrap">
    <script src="${BADGE_BASE}?theme=${theme}"></script>
  </div>
</body>
</html>`;

  try {
    await page.setContent(html, { waitUntil: "networkidle", timeout: 30000 });

    await page.waitForFunction(
      () => {
        const wrap = document.getElementById("badge-wrap");
        if (!wrap) return false;
        const nodes = Array.from(wrap.querySelectorAll("iframe, div, a, svg, img"));
        return nodes.some((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width >= 120 && rect.height >= 40;
        });
      },
      null,
      { timeout: 15000 }
    );

    const hasIframe = await page.$("#badge-wrap iframe");
    if (hasIframe) {
      const frame = await hasIframe.contentFrame();
      if (frame) {
        await frame.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      }
    }

    await page.waitForTimeout(1500);

    const wrap = page.locator("#badge-wrap");
    const box = await wrap.boundingBox();
    if (!box || box.width < 120 || box.height < 40) {
      throw new Error(`Rendered badge bounding box too small: ${JSON.stringify(box)}`);
    }

    const outPath = resolve(DIST_DIR, `thm-badge-${theme}.png`);
    await wrap.screenshot({ path: outPath, omitBackground: true });

    const size = statSync(outPath).size;
    if (size <= 2000) {
      throw new Error(`Captured PNG too small (${size} bytes) for theme=${theme}`);
    }
    console.log(`[OK] ${outPath} (${Math.round(box.width)}x${Math.round(box.height)}, ${size} bytes)`);
  } catch (err) {
    console.error(`[FAIL] TryHackMe badge capture failed (${theme}): ${err.message}`);
    if (networkIssues.length) console.error("HTTP errors:", networkIssues.join("; "));
    if (consoleErrors.length) console.error("Console errors:", consoleErrors.join("; "));
    throw err;
  } finally {
    await context.close();
  }
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const theme of ["dark", "light"]) {
      await captureTheme(browser, theme);
    }
  } finally {
    await browser.close();
  }
}

main().catch(() => process.exit(1));
