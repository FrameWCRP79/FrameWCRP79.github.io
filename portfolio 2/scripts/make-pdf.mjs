// Print the résumé pages in /out to PDF (run after `next build`).
// Usage: node scripts/make-pdf.mjs   (needs: npx playwright install chromium)
import { createServer } from "node:http";
import { readFile, stat, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json" };

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length) || "/";
  let file = normalize(join(OUT, path));
  if (!file.startsWith(OUT)) return res.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, r));
const origin = `http://localhost:${server.address().port}${BASE}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ colorScheme: "light" });
for (const lang of ["en", "th"]) {
  await page.goto(`${origin}/resume/${lang}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
  const name = `Watcharaporn_Pradidtaen_Resume_${lang.toUpperCase()}.pdf`;
  await writeFile(join(OUT, name), pdf);
  console.log(`wrote out/${name} (${Math.round(pdf.length / 1024)} KB)`);
}
await browser.close();
server.close();
