import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const dataDir = path.join(__dirname, "data");
const resumeDir = path.join(__dirname, "resume");
const resumePath = process.env.RESUME_PDF_PATH
  ? path.resolve(process.env.RESUME_PDF_PATH)
  : path.join(resumeDir, "Akshitha-Kuruganti-Resume.pdf");
const port = Number(process.env.PORT || 3001);

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(resumeDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, "resume.sqlite"));
db.exec(`
  CREATE TABLE IF NOT EXISTS resume_downloads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    downloaded_at TEXT NOT NULL
  )
`);

function createPlaceholderPdf() {
  const text = `BT
/F1 24 Tf
72 720 Td
(Sree Sesha Akshitha Kuruganti) Tj
0 -36 Td
/F1 12 Tf
(Resume PDF) Tj
0 -24 Td
(Replace this placeholder by uploading your final resume PDF.) Tj
ET`;

  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objects[3] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[5] = `<< /Length ${Buffer.byteLength(text)} >>\nstream\n${text}\nendstream`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 1; i <= 5; i += 1) {
    offsets[i] = Buffer.byteLength(pdf);
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf);
  pdf += "xref\n0 6\n0000000000 65535 f \n";
  for (let i = 1; i <= 5; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  fs.writeFileSync(resumePath, pdf, "ascii");
}

if (!fs.existsSync(resumePath)) createPlaceholderPdf();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
};

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

function serveStatic(response, requestPath) {
  const distDir = path.join(projectRoot, "dist");
  const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  let filePath = path.resolve(distDir, relativePath);

  if (!filePath.startsWith(`${distDir}${path.sep}`) && filePath !== path.join(distDir, "index.html")) {
    sendJson(response, 403, { error: "Forbidden" });
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, "index.html");
  }

  if (!fs.existsSync(filePath)) {
    sendJson(response, 404, { error: "Frontend build not found. Run npm run build." });
    return;
  }

  response.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);

  if (url.pathname === "/api/resume/status") {
    const row = db.prepare("SELECT COUNT(*) AS count FROM resume_downloads").get();
    sendJson(response, 200, {
      available: fs.existsSync(resumePath),
      downloadCount: Number(row.count),
    });
    return;
  }

  if (url.pathname === "/api/resume/download") {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.setHeader("Allow", "GET, HEAD");
      sendJson(response, 405, { error: "Method not allowed" });
      return;
    }

    if (!fs.existsSync(resumePath)) {
      sendJson(response, 404, { error: "Resume PDF not found" });
      return;
    }

    if (request.method === "GET") {
      db.prepare("INSERT INTO resume_downloads (downloaded_at) VALUES (?)").run(new Date().toISOString());
    }

    const stat = fs.statSync(resumePath);
    response.writeHead(200, {
      "Content-Type": "application/pdf",
      "Content-Length": stat.size,
      "Content-Disposition": 'attachment; filename="Akshitha-Kuruganti-Resume.pdf"',
      "Cache-Control": "no-store",
    });

    if (request.method === "HEAD") response.end();
    else fs.createReadStream(resumePath).pipe(response);
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "API route not found" });
    return;
  }

  serveStatic(response, url.pathname);
});

server.listen(port, () => {
  console.log(`Portfolio server running at http://localhost:${port}`);
  console.log(`Resume PDF: ${resumePath}`);
});
