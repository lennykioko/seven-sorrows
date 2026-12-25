// Builds public/seven-sorrows-rosary.pdf — a simple prayer booklet for
// offline use, generated from the same content as the site (lib/sorrows.ts).
//
//   bun run pdf        (or: node scripts/build-pdf.mjs)
//
// Requires Node 22.18+ (TypeScript type stripping) and Google Chrome.
// Override the browser with CHROME_PATH=/path/to/chrome.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const S = await import(pathToFileURL(path.join(root, "lib/sorrows.ts")).href);

const chrome =
  process.env.CHROME_PATH ??
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found — set CHROME_PATH.");

const esc = (t) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const dir = mkdtempSync(path.join(tmpdir(), "sorrows-pdf-"));
// Smaller images keep the booklet light for phones. Uses macOS `sips` when
// available; otherwise the site images are embedded as-is.
const img = (p) => {
  const src = path.join(root, "public", p);
  const small = path.join(dir, path.basename(p));
  try {
    execFileSync("sips", ["-Z", "640", "-s", "format", "jpeg", "-s", "formatOptions", "72", src, "--out", small], { stdio: "ignore" });
    return pathToFileURL(small).href;
  } catch {
    return pathToFileURL(src).href;
  }
};
const paras = (arr) => arr.map((p) => `<p>${esc(p)}</p>`).join("");

const sorrowPages = S.SORROWS.map(
  (s) => `
<section class="page sorrow${s.prayer.length > 2 ? " long" : ""}">
  <div class="art"><img src="${img(s.image)}" alt=""></div>
  <div class="kicker">The ${s.ordinal} Sword of Sorrow</div>
  <h2>${s.number}. ${esc(s.title)}</h2>
  <div class="ref">${esc(s.scriptureRef)}</div>
  <p class="reflection">${esc(s.reflection)}</p>
  <div class="label">Prayer</div>
  <div class="prayer">${paras(s.prayer)}</div>
  <div class="end">
    <p class="rubric">Pray 1 Our Father and 7 Hail Marys</p>
    <p class="refrain">${esc(S.REFRAIN)}</p>
  </div>
</section>`
).join("");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>The Rosary of the Seven Sorrows of Mary</title>
<style>
  @page { size: A5; margin: 11mm 11.5mm 13mm; }
  @page {
    @bottom-center { content: counter(page); font: 600 8.5pt "Avenir Next", "Helvetica Neue", Arial, sans-serif; color: #8a90a0; }
  }
  @page :first { @bottom-center { content: none; } }
  :root { --blue:#1D4589; --deep:#15336A; --soft:#E6EDF8; --red:#8E2431; --gold:#A9813F; --ink:#1B2233; --muted:#5C6372; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin:0; color:var(--ink); font: 10.6pt/1.48 Georgia, "Iowan Old Style", "Times New Roman", serif; }
  h1,h2,h3,.kicker,.label,.rubric,.ref,.sans { font-family: "Avenir Next", "Helvetica Neue", Arial, sans-serif; }
  .page { break-after: page; }
  .page:last-child { break-after: auto; }
  p { margin: 0 0 0.55em; }

  /* Cover */
  .cover { height: 182mm; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; }
  .cover img { width: 62mm; height: 85mm; object-fit: cover; border-radius: 4mm; box-shadow: 0 0 0 0.4mm #d7deea; }
  .cover .orn { color: var(--gold); letter-spacing: .5em; font-size: 10pt; margin: 7mm 0 3mm; }
  .cover h1 { color: var(--blue); font-size: 22pt; line-height: 1.12; margin: 0 0 3mm; font-weight: 800; }
  .cover .sub { font-style: italic; color: var(--muted); font-size: 11.5pt; }
  .cover .tag { margin-top: 8mm; font-size: 9pt; color: var(--muted); font-family: "Avenir Next", Arial, sans-serif; letter-spacing:.08em; text-transform: uppercase; }

  h2 { color: var(--blue); font-size: 14.5pt; line-height: 1.2; margin: 0 0 1.5mm; font-weight: 800; }
  h3 { color: var(--ink); font-size: 11pt; margin: 3.5mm 0 1mm; font-weight: 700; }
  .kicker { color: var(--red); font-size: 8pt; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 1mm; }
  .label { color: var(--muted); font-size: 8pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; margin: 4mm 0 1.5mm; }
  .rubric { color: var(--red); font-size: 8.5pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin: 3mm 0 1.5mm; }
  .end { break-inside: avoid; }
  .refrain { color: var(--blue); font-style: italic; font-weight: 600; }
  .ref { color: var(--muted); font-size: 9.5pt; font-weight: 600; margin-bottom: 3mm; }
  .reflection { font-style: italic; color: #3c4252; font-size: 9.6pt; border-left: 0.8mm solid var(--gold); padding-left: 3mm; }
  .prayer p { text-align: left; }
  .art { height: 36mm; margin-bottom: 4mm; border-radius: 2.5mm; overflow: hidden; background: var(--soft); }
  .long .art { height: 24mm; }
  .long .prayer { font-size: 10pt; line-height: 1.42; }
  .long .reflection { font-size: 9.2pt; }
  .art img { width: 100%; height: 100%; object-fit: cover; display:block; }

  .steps { list-style: none; padding: 0; margin: 3mm 0 0; counter-reset: s; }
  .steps li { counter-increment: s; position: relative; padding-left: 9mm; margin-bottom: 2.5mm; }
  .steps li::before { content: counter(s); position:absolute; left:0; top:0.2mm; width:6mm; height:6mm; border-radius:50%; background:var(--blue); color:#fff; font: 700 8.5pt/6mm "Avenir Next", Arial, sans-serif; text-align:center; }
  .steps b { font-family: "Avenir Next", Arial, sans-serif; }
  .box { background: var(--soft); border-radius: 3mm; padding: 3mm 4.5mm; margin-top: 3.5mm; }
  .graces { padding-left: 5.5mm; margin: 2mm 0 0; }
  .graces { font-size: 9.8pt; line-height: 1.42; }
  .graces li { margin-bottom: 1.4mm; }
  .small { font-size: 9pt; color: var(--muted); }
  .center { text-align: center; }
</style></head>
<body>

<section class="page cover">
  <img src="${img("/ourLadyOfKibeho.jpg")}" alt="">
  <div class="orn">✦ ✦ ✦</div>
  <h1>The Rosary of the<br>Seven Sorrows of Mary</h1>
  <div class="sub">As revived by Our Lady of Kibeho,<br>Mother of the Word</div>
  <div class="tag">A prayer booklet</div>
</section>

<section class="page">
  <h2>How to pray</h2>
  <p>At Kibeho, Rwanda, Our Lady asked that this rosary be prayed again throughout the world. It takes about twenty minutes.</p>
  <ol class="steps">
    ${S.HOW_TO_PRAY.map((h) => `<li><b>${esc(h.step)}.</b> ${esc(h.detail)}</li>`).join("")}
  </ol>
  <div class="box">
    <div class="label" style="margin-top:0">After every set of Hail Marys</div>
    <p class="refrain" style="margin:0">${esc(S.REFRAIN)}</p>
  </div>
  <h3>The Our Father</h3>
  <p>${esc(S.OUR_FATHER)}</p>
  <h3>The Hail Mary</h3>
  <p>${esc(S.HAIL_MARY)}</p>
</section>

<section class="page">
  <h2>Opening prayers</h2>
  <p class="rubric" style="margin-top:2mm">The Sign of the Cross</p>
  <p>${esc(S.SIGN_OF_THE_CROSS)}</p>
  <p class="rubric">Introductory Prayer</p>
  <p>${esc(S.INTRODUCTORY_PRAYER)}</p>
  <p class="rubric">Act of Contrition</p>
  <p>${esc(S.ACT_OF_CONTRITION)}</p>
  <p class="rubric">Pray 3 Hail Marys in honor of the tears of Mary</p>
  <p class="refrain">${esc(S.REFRAIN)}</p>
</section>

${sorrowPages}

<section class="page">
  <h2>Closing prayers</h2>
  <p class="rubric" style="margin-top:2mm">Concluding Prayer</p>
  <p>${esc(S.CONCLUDING_PRAYER)}</p>
  <p class="rubric">Three times, say</p>
  <p class="refrain">${esc(S.FINAL_INVOCATION)}</p>
  <p class="refrain">${esc(S.FINAL_INVOCATION)}</p>
  <p class="refrain">${esc(S.FINAL_INVOCATION)}</p>
  <p class="rubric">The Sign of the Cross</p>
  <p>${esc(S.SIGN_OF_THE_CROSS)}</p>
</section>

<section class="page">
  <h2>Prayer to Our Lady of Kibeho</h2>
  <div class="prayer" style="margin-top:3mm">${paras(S.KIBEHO_PRAYER)}</div>
  <p class="refrain">${esc(S.KIBEHO_PRAYER_CLOSING)}</p>
</section>

<section class="page">
  <h2>The promises</h2>
  <div class="box" style="margin-top:3mm">
    <div class="label" style="margin-top:0">The promise of Kibeho</div>
    <p style="margin:0">To all who pray this rosary sincerely, meditating on her sorrows, Our Lady promised the grace of true repentance — a heart truly sorry for sin, freed from its guilt, and turned back to God.</p>
  </div>
  <h3>The seven graces</h3>
  <p class="small">Traditionally revealed to St. Bridget of Sweden, for those who honor Our Lady each day with seven Hail Marys, meditating on her tears and sorrows:</p>
  <ol class="graces">${S.SEVEN_GRACES.map((g) => `<li>${esc(g)}</li>`).join("")}</ol>
  <p class="small center" style="margin-top:6mm">Scripture references from the New American Bible, Revised Edition.<br>Sacred art: Giotto (Scrovegni Chapel) and Caravaggio — public domain.</p>
</section>

</body></html>`;

const htmlFile = path.join(dir, "booklet.html");
const out = path.join(root, "public", "seven-sorrows-rosary.pdf");
writeFileSync(htmlFile, html);
try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-pdf-header-footer",
      "--allow-file-access-from-files",
      `--user-data-dir=${path.join(dir, "profile")}`,
      `--print-to-pdf=${out}`,
      pathToFileURL(htmlFile).href,
    ],
    { stdio: "inherit", timeout: 120_000 }
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`✓ Wrote ${path.relative(root, out)}`);
