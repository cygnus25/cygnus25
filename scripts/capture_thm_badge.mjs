import { mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { chromium } from "playwright";

const BADGE_BASE =
  "https://tryhackme.com/badge/t/399343d6f33073e4f06088186a28bd9067034ee1221f42306bbae2baf913127c31ea43fa99771245afc8b3d885a056f2";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const DIST_DIR = resolve("dist");
mkdirSync(DIST_DIR, { recursive: true });

function startBadgeServer() {
  return new Promise((resolvePromise, reject) => {
    const server = createServer((req, res) => {
      const theme = req.url === "/light" ? "light" : "dark";
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    html, body { margin: 0; padding: 8px; background: transparent; }
    body > :not(script) { filter: grayscale(100%) contrast(1.06); }
  </style>
</head>
<body>
  <script src="${BADGE_BASE}?theme=${theme}"></script>
</body>
</html>`;
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolvePromise({ server, port: addr.port });
    });
  });
}

async function captureTheme(browser, port, theme) {
  const context = await browser.newContext({
    userAgent: USER_AGENT,
    viewport: { width: 800, height: 400 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const responses = [];
  const consoleErrors = [];
  page.on("response", (res) => {
    if (res.url().includes("tryhackme.com")) {
      const ct = res.headers()["content-type"] || "";
      responses.push(`${res.status()} [${ct}] ${res.url()}`);
    }
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  try {
    await page.goto(`http://127.0.0.1:${port}/${theme}`, {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    await page.waitForFunction(
      () => {
        const candidates = Array.from(document.body.querySelectorAll("*")).filter(
          (el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE"
        );
        return candidates.some((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width >= 100 && rect.height >= 36;
        });
      },
      null,
      { timeout: 20000 }
    );

    const iframeEl = await page.$("body iframe");
    if (iframeEl) {
      const frame = await iframeEl.contentFrame();
      if (frame) {
        await frame.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      }
    }

    await page.waitForTimeout(1500);

    const targetBox = await page.evaluate(() => {
      const iframe = document.body.querySelector("iframe");
      if (iframe) {
        const r = iframe.getBoundingClientRect();
        if (r.width >= 100 && r.height >= 36) {
          return { selector: "body iframe", width: r.width, height: r.height };
        }
      }
      const children = Array.from(document.body.children).filter(
        (el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE"
      );
      for (let i = 0; i < children.length; i++) {
        const r = children[i].getBoundingClientRect();
        if (r.width >= 100 && r.height >= 36) {
          children[i].setAttribute("data-thm-capture", "1");
          return { selector: "[data-thm-capture='1']", width: r.width, height: r.height };
        }
      }
      return null;
    });

    if (!targetBox) {
      throw new Error("No rendered badge element with width >= 100 and height >= 36 found.");
    }

    const outPath = resolve(DIST_DIR, `thm-badge-${theme}.png`);
    await page.locator(targetBox.selector).first().screenshot({
      path: outPath,
      omitBackground: true,
    });

    const size = statSync(outPath).size;
    if (size <= 2000) {
      throw new Error(`Captured PNG too small (${size} bytes) for theme=${theme}`);
    }
    console.log(
      `[OK] ${outPath} (${Math.round(targetBox.width)}x${Math.round(targetBox.height)}, ${size} bytes)`
    );
  } catch (err) {
    const bodySnippet = await page
      .evaluate(() => document.body.innerHTML.slice(0, 600))
      .catch(() => "<unavailable>");
    console.error(`[FAIL] TryHackMe badge capture failed (${theme}): ${err.message}`);
    console.error("THM responses:", responses.length ? responses.join(" | ") : "none");
    if (consoleErrors.length) console.error("Console errors:", consoleErrors.join("; "));
    console.error("Body HTML snippet:", bodySnippet);
    throw err;
  } finally {
    await context.close();
  }
}

async function main() {
  const { server, port } = await startBadgeServer();
  const browser = await chromium.launch({ headless: true });
  try {
    for (const theme of ["dark", "light"]) {
      await captureTheme(browser, port, theme);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(() => process.exit(1));
