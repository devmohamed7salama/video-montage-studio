#!/usr/bin/env node
/**
 * أداة تحويل الكود البرمجي إلى صورة احترافية بدقة 4K وخلفية شفافة (Ray.so / Carbon البديل المحلي)
 * Uses Shiki for VS Code syntax highlighting + Playwright (or HTML output) to render crisp macOS code cards.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { codeToHtml } from "shiki";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const GENERATED_DIR = path.join(ROOT_DIR, "public", "generated");

async function generateCodeCard({
  code,
  lang = "typescript",
  title = "montage-engine.ts",
  theme = "Tokyo Night",
  outputName = "code-snippet",
}) {
  fs.mkdirSync(GENERATED_DIR, { recursive: true });

  const highlightedHtml = await codeToHtml(code.trim(), {
    lang,
    theme: "tokyo-night",
  });

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: transparent;
    display: inline-block;
    padding: 36px;
    font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
  }
  .window {
    background: linear-gradient(145deg, #1a1b26 0%, #13141c 100%);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 28px 60px rgba(0, 0, 0, 0.65), 0 0 40px rgba(56, 189, 248, 0.15);
    overflow: hidden;
    min-width: 640px;
  }
  .titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    background: rgba(255, 255, 255, 0.04);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .dots { display: flex; gap: 8px; }
  .dot { width: 12px; height: 12px; border-radius: 50%; }
  .dot.red { background: #ff5f56; }
  .dot.yellow { background: #ffbd2e; }
  .dot.green { background: #27c93f; }
  .filename {
    color: #94a3b8;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.4px;
  }
  .code-body {
    padding: 24px 28px;
    font-size: 18px;
    line-height: 1.65;
  }
  pre.shiki {
    background: transparent !important;
    margin: 0;
    overflow: visible;
  }
</style>
</head>
<body>
  <div class="window" id="card">
    <div class="titlebar">
      <div class="dots">
        <div class="dot red"></div>
        <div class="dot yellow"></div>
        <div class="dot green"></div>
      </div>
      <div class="filename">${title}</div>
      <div style="width: 48px;"></div>
    </div>
    <div class="code-body">
      ${highlightedHtml}
    </div>
  </div>
</body>
</html>`;

  const htmlPath = path.join(GENERATED_DIR, `${outputName}.html`);
  fs.writeFileSync(htmlPath, fullHtml, "utf-8");
  console.log(`[Code2Img] Saved highlighted HTML card -> ${htmlPath}`);

  // Try rendering 4K Retina PNG if Chromium is available via Playwright
  try {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch();
    const page = await browser.newPage({
      deviceScaleFactor: 3,
      viewport: { width: 1400, height: 900 },
    });
    await page.setContent(fullHtml, { waitUntil: "networkidle" });
    const card = await page.locator("body");
    const pngPath = path.join(GENERATED_DIR, `${outputName}.png`);
    await card.screenshot({ path: pngPath, omitBackground: true });
    await browser.close();
    console.log(`[Code2Img] Rendered 4K Retina transparent PNG -> ${pngPath}`);
  } catch (err) {
    console.log(`[Code2Img] HTML card is ready (and Shiki is directly embedded in Remotion scenes!).`);
  }
}

const sampleCode = `import { Composition, spring, useCurrentFrame } from "remotion";

export const MontageEngine = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: 60, config: { damping: 12 } });

  return (
    <Scene scale={scale} quality="4K_60FPS">
      <ArabicCaptions highlightColor="#FACC15" />
      <CodeWalkthrough theme="tokyo-night" />
    </Scene>
  );
};`;

generateCodeCard({
  code: sampleCode,
  lang: "tsx",
  title: "MontageEngine.tsx",
  outputName: "sample-code-card",
});

