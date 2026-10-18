// Builds product cutouts from the photographed blank-garment mockups
// (assets/mockups, from the Composure mockup pack on Drive) and the real print
// artwork (assets/prints, from `npm run import-assets`).
//
// For every product colourway it recolours the garment while keeping the
// fabric's folds, lays the trimmed artwork on at a named anchor (chest, back…),
// lets the prints pick up the same shading, and saves a transparent PNG.
//
// Output: public/products/cutouts/{handle}-{colour}-{front|back}.webp  (900×1050, with alpha)
// Run: npm run garments   (set CHROME_PATH if Chrome isn't in the default macOS location)

import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogue = JSON.parse(readFileSync(join(root, "lib/commerce/mock/catalogue.json"), "utf8"));
const outDir = join(root, "public/products/cutouts");
const file = (...p) => pathToFileURL(join(root, "assets", ...p)).href;
const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/**
 * Garment templates. Anchors are print centres and widths in the template's
 * 1600×1600 pixel space. Tees and hoodies are photographed in black and
 * recoloured; caps come as a black and a white blank.
 */
const templates = {
  tee: {
    views: { front: "tee-front.png", back: "tee-back.png" },
    anchors: {
      chest: { x: 1010, y: 430, w: 150 },
      "back-upper": { x: 800, y: 520, w: 700 },
      back: { x: 800, y: 660, w: 560 },
    },
  },
  hoodie: {
    views: { front: "hoodie-front.png", back: "hoodie-back.png" },
    anchors: {
      chest: { x: 1030, y: 560, w: 150 },
      "back-upper": { x: 815, y: 620, w: 620 },
      back: { x: 815, y: 720, w: 500 },
    },
  },
  cap: {
    views: { front: { light: "cap-front-white.png", dark: "cap-front-black.png" } },
    anchors: { front: { x: 800, y: 590, w: 470 } },
  },
};

export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** `{w}` → white/black and `{l}` → light/dark, chosen for contrast with the garment. */
const resolveArt = (art, tone) =>
  art.replace("{w}", tone === "dark" ? "white" : "black").replace("{l}", tone === "dark" ? "light" : "dark");

const pageScript = /* js */ `
const load = async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

function trimmed(img) {
  const c = new OffscreenCanvas(img.naturalWidth, img.naturalHeight);
  const x = c.getContext("2d");
  x.drawImage(img, 0, 0);
  const { data, width, height } = x.getImageData(0, 0, c.width, c.height);
  let x0 = width, y0 = height, x1 = 0, y1 = 0;
  for (let y = 0; y < height; y++) for (let i = 0; i < width; i++) {
    if (data[(y * width + i) * 4 + 3] > 12) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  return { img, sx: x0, sy: y0, sw: x1 - x0 + 1, sh: y1 - y0 + 1 };
}

window.compose = async ({ template, colour, recolour, prints, outW, outH }) => {
  const base = await load(template);
  const S = base.naturalWidth;
  const g = new OffscreenCanvas(S, S).getContext("2d", { willReadFrequently: true });
  g.drawImage(base, 0, 0);
  const garment = g.getImageData(0, 0, S, S);
  const gd = garment.data;

  // Shading map: each pixel's brightness relative to the garment's median,
  // as an absolute difference so a black photo doesn't over-amplify.
  const shade = new Float32Array(S * S);
  const samples = [];
  for (let p = 0; p < S * S; p++) {
    const L = lum(gd[p * 4], gd[p * 4 + 1], gd[p * 4 + 2]);
    shade[p] = L;
    if (gd[p * 4 + 3] > 200 && p % 7 === 0) samples.push(L);
  }
  samples.sort((a, b) => a - b);
  const median = samples[Math.floor(samples.length / 2)] ?? 0.1;
  for (let p = 0; p < S * S; p++) shade[p] = shade[p] - median;

  // Recolour: keep folds, map the median tone to the target colour.
  if (recolour) {
    const [cr, cg, cb] = hex(colour);
    const light = lum(cr, cg, cb) > 0.45;
    // Source blacks carry folds in a narrow tonal range; spread them per target.
    const src = median < 0.3 ? "dark" : "light";
    const gain = src === "dark" ? (light ? 1.1 : 2.6) : light ? 0.9 : 1.6;
    const [lo, hi] = light ? [0.8, 1.06] : [0.55, 1.55];
    for (let p = 0; p < S * S; p++) {
      const a = gd[p * 4 + 3];
      if (!a) continue;
      // Soft edge pixels keep the flat colour, so there's no dark fringe.
      const f = a < 200 ? 0.96 : Math.min(hi, Math.max(lo, 0.97 + shade[p] * gain));
      gd[p * 4] = Math.min(255, cr * f);
      gd[p * 4 + 1] = Math.min(255, cg * f);
      gd[p * 4 + 2] = Math.min(255, cb * f);
    }
  }

  // Prints, drawn onto their own layer, clipped to the garment.
  const layer = new OffscreenCanvas(S, S).getContext("2d", { willReadFrequently: true });
  for (const p of prints) {
    const t = trimmed(await load(p.src));
    const w = p.w, h = w * (t.sh / t.sw);
    layer.drawImage(t.img, t.sx, t.sy, t.sw, t.sh, p.x - w / 2, p.y - h / 2, w, h);
  }
  const pd = layer.getImageData(0, 0, S, S).data;
  for (let p = 0; p < S * S; p++) {
    const a = (pd[p * 4 + 3] / 255) * (gd[p * 4 + 3] / 255);
    if (!a) continue;
    // Prints follow the fabric's folds, more softly than the fabric itself.
    const f = Math.min(1.1, Math.max(0.75, 1 + shade[p] * 1.2));
    for (let c = 0; c < 3; c++) gd[p * 4 + c] = gd[p * 4 + c] * (1 - a) + Math.min(255, pd[p * 4 + c] * f) * a;
  }
  g.putImageData(garment, 0, 0);

  // Crop to the garment and fit it into the output frame.
  let x0 = S, y0 = S, x1 = 0, y1 = 0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (gd[(y * S + x) * 4 + 3] > 16) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
  const pad = 0.05;
  const scale = Math.min((outW * (1 - 2 * pad)) / bw, (outH * (1 - 2 * pad)) / bh);
  const out = new OffscreenCanvas(outW, outH);
  const o = out.getContext("2d");
  o.imageSmoothingQuality = "high";
  o.drawImage(g.canvas, x0, y0, bw, bh, (outW - bw * scale) / 2, (outH - bh * scale) / 2, bw * scale, bh * scale);
  const buf = new Uint8Array(await (await out.convertToBlob({ type: "image/webp", quality: 0.9 })).arrayBuffer());
  let bin = "";
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(bin);
};`;

async function launch() {
  const profile = mkdtempSync(join(tmpdir(), "composure-garments-"));
  const port = 9400 + Math.floor(Math.random() * 400);
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--hide-scrollbars",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "--allow-file-access-from-files",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let targets;
  for (let i = 0; i < 40 && !targets; i++) {
    await new Promise((r) => setTimeout(r, 250));
    targets = await fetch(`http://127.0.0.1:${port}/json`)
      .then((r) => r.json())
      .catch(() => undefined);
  }
  const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) pending.get(m.id)?.(m);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const i = ++id;
      pending.set(i, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  const close = async () => {
    ws.close();
    const exited = new Promise((r) => chrome.once("exit", r));
    chrome.kill();
    await exited;
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { send, close };
}

const { send, close } = await launch();
try {
  const page = join(mkdtempSync(join(tmpdir(), "composure-page-")), "render.html");
  writeFileSync(page, `<!doctype html><html><body><script>${pageScript}</script></body></html>`);
  await send("Page.enable");
  await send("Page.navigate", { url: pathToFileURL(page).href });
  await new Promise((r) => setTimeout(r, 600));

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  let count = 0;
  for (const product of catalogue.products) {
    const t = templates[product.garment];
    if (!t) continue;
    for (const colour of product.colours) {
      for (const [view, source] of Object.entries(t.views)) {
        const isBlack = colour.hex.toLowerCase() === "#1b1b1b";
        const name = typeof source === "string" ? source : source[isBlack ? "dark" : "light"];
        const prints = (product.prints[view] ?? []).map((p) => {
          const a = t.anchors[p.at];
          if (!a) throw new Error(`${product.handle}: unknown anchor "${p.at}" for ${product.garment}`);
          return {
            x: a.x,
            y: a.y + (p.dy ?? 0),
            w: a.w * (p.scale ?? 1),
            src: file("prints", `${resolveArt(p.art, colour.tone)}.png`),
          };
        });
        const args = {
          template: file("mockups", name),
          colour: colour.hex,
          // Black blanks stay as photographed; everything else is recoloured
          // (the white cap is tinted the same way).
          recolour: !isBlack,
          prints,
          outW: 900,
          outH: 1050,
        };
        const res = await send("Runtime.evaluate", {
          expression: `compose(${JSON.stringify(args)})`,
          awaitPromise: true,
          returnByValue: true,
        });
        if (res.exceptionDetails) {
          throw new Error(`${product.handle} ${colour.name} ${view}: ${res.exceptionDetails.exception?.description}`);
        }
        writeFileSync(
          join(outDir, `${product.handle}-${slug(colour.name)}-${view}.webp`),
          Buffer.from(res.result.value, "base64"),
        );
        count++;
      }
    }
  }
  console.log(`Rendered ${count} cutouts into public/products/cutouts`);
} finally {
  await close();
}
