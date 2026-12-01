// Local-only content editor. Run: npm run admin, then open http://127.0.0.1:4321
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const contentPath = path.join(root, "lib/content.json");
const LISTS = ["about", "education", "experience", "projects", "skills", "papers", "certifications", "posts"];
function validate(d) {
  if (!d || typeof d !== "object") return "Bad data.";
  if (!d.profile || !d.profile.name) return "Name is required.";
  for (const k of LISTS) if (!Array.isArray(d[k])) return `${k} must be a list.`;
  const ids = d.projects.map((p) => p.id);
  if (new Set(ids).size !== ids.length) return "Project ids must be unique.";
  if (d.projects.some((p) => !p.id || !/^[a-z0-9-]+$/.test(p.id))) return "Project ids: lowercase letters, numbers and dashes only.";
  return null;
}
const json = (res, code, obj) => { res.statusCode = code; res.setHeader("content-type", "application/json"); res.end(JSON.stringify(obj)); };
const file = (res, p, type) => { res.setHeader("content-type", type); res.end(fs.readFileSync(p)); };
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") return file(res, path.join(here, "admin/index.html"), "text/html");
  if (req.method === "GET" && req.url === "/app.js") return file(res, path.join(here, "admin/app.js"), "text/javascript");
  if (req.url === "/api/content" && req.method === "GET") return json(res, 200, JSON.parse(fs.readFileSync(contentPath, "utf8")));
  if (req.url === "/api/content" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const err = validate(data);
        if (err) return json(res, 400, { ok: false, error: err });
        fs.writeFileSync(contentPath, JSON.stringify(data, null, 2) + "\n");
        execFileSync(process.execPath, [path.join(here, "generate-data.mjs")], { cwd: root, stdio: "inherit" });
        json(res, 200, { ok: true });
      } catch (e) { json(res, 500, { ok: false, error: String(e.message) }); }
    });
    return;
  }
  res.statusCode = 404; res.end("not found");
});
server.listen(4321, "127.0.0.1", () => console.log("Admin running at http://127.0.0.1:4321 (this computer only)"));
