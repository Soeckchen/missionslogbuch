/* ============================================================
   Minimaler lokaler Server (keine Abhängigkeiten nötig)
   Wird nur benötigt, damit der Browser die App als "Installierbar"
   erkennt (PWA-Installation erfordert http(s), nicht file://).
   Start: node serve.js   →  dann http://localhost:8420 öffnen
   ============================================================ */

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8420;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};

http.createServer((req, res) => {
  let filePath = decodeURIComponent(req.url.split("?")[0]);
  if (filePath === "/") filePath = "/index.html";
  const fullPath = path.join(ROOT, filePath);

  if (!fullPath.startsWith(ROOT)) { res.writeHead(403); res.end("Verboten"); return; }

  fs.readFile(fullPath, (err, data) => {
    if (err) { res.writeHead(404); res.end("Nicht gefunden: " + filePath); return; }
    const ext = path.extname(fullPath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log(`\n  Missionslogbuch läuft auf: http://localhost:${PORT}\n  Zum Beenden: Strg+C\n`);
});
