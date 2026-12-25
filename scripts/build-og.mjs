// Builds app/opengraph-image.png and app/twitter-image.png (1200×630)
// with headless Chrome.   node scripts/build-og.mjs
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chrome =
  process.env.CHROME_PATH ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync);
if (!chrome) throw new Error("Chrome not found — set CHROME_PATH.");
const img = (p) => pathToFileURL(path.join(root, "public", p)).href;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{display:flex;background:linear-gradient(135deg,#15336A,#1D4589 60%,#2B5BAA);font-family:"Avenir Next","Helvetica Neue",Arial,sans-serif;color:#fff}
  .pic{width:400px;height:630px;background:url('${img("/ourLadyOfKibeho.jpg")}') center 20%/cover}
  .txt{flex:1;padding:70px 64px;display:flex;flex-direction:column;justify-content:center}
  .orn{color:#D9B672;letter-spacing:.5em;font-size:22px;margin-bottom:22px}
  h1{font-size:68px;line-height:1.02;margin:0 0 22px;font-weight:800;letter-spacing:-.01em}
  p{font-family:Georgia,serif;font-style:italic;font-size:28px;line-height:1.35;margin:0;color:#DCE5F5}
  .row{display:flex;gap:10px;margin-top:38px}
  .row span{width:46px;height:46px;border-radius:50%;background:url('${img("/sorrows/sorrow-1.jpg")}') center/cover;box-shadow:0 0 0 3px #D9B672}
</style></head><body><div class="pic"></div><div class="txt">
  <div class="orn">✦ ✦ ✦</div><h1>The Seven Sorrows Rosary</h1>
  <p>As revived by Our Lady of Kibeho, Mother of the Word</p>
  <div class="row">${[1,2,3,4,5,6,7].map(n=>`<span style="background-image:url('${img(`/sorrows/sorrow-${n}.jpg`)}')"></span>`).join("")}</div>
</div></body></html>`;

const dir = mkdtempSync(path.join(tmpdir(), "sorrows-og-"));
const file = path.join(dir, "og.html");
const out = path.join(root, "app", "opengraph-image.png");
writeFileSync(file, html);
try {
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    `--user-data-dir=${path.join(dir, "profile")}`, "--window-size=1200,630", `--screenshot=${out}`, pathToFileURL(file).href],
    { stdio: "ignore", timeout: 120_000 });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
copyFileSync(out, path.join(root, "app", "twitter-image.png"));
console.log("✓ Wrote app/opengraph-image.png and app/twitter-image.png");
