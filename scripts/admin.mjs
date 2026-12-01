// Local-only content editor. Run: npm run admin, then open http://127.0.0.1:4321
// Save    -> writes content, builds, commits and pushes to the test branch (preview).
// Publish -> merges test into main (live site).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const contentPath = path.join(root, "lib/content.json");
const CONTENT_FILES = ["lib/content.json", "lib/data.ts", "public/resume.pdf"];
const DRAFT = "test";
const LIVE = "main";
const LISTS = ["about", "education", "experience", "projects", "skills", "papers", "certifications", "posts"];
const LABELS = { profile: "profile", about: "about", education: "education", experience: "experience", projects: "projects", skills: "skills", papers: "research", certifications: "certifications", posts: "posts" };
let busy = false;

const remoteHas = (b) => { try { return git("branch", "-r", "--list", `origin/${b}`) !== ""; } catch { return false; } };
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const errText = (e) => `${e.stdout || ""}${e.stderr || ""}`.trim().split("\n").slice(-8).join("\n") || e.message;

function validate(d) {
  if (!d || typeof d !== "object") return "Bad data.";
  if (!d.profile || !d.profile.name) return "Name is required.";
  for (const k of LISTS) if (!Array.isArray(d[k])) return `${k} must be a list.`;
  const ids = d.projects.map((p) => p.id);
  if (new Set(ids).size !== ids.length) return "Project ids must be unique.";
  if (d.projects.some((p) => !p.id || !/^[a-z0-9-]+$/.test(p.id))) return "Project ids: lowercase letters, numbers and dashes only.";
  return null;
}
function summarize(oldC, newC) {
  const keys = Object.keys(newC).filter((k) => JSON.stringify(oldC[k]) !== JSON.stringify(newC[k]));
  const names = [...new Set(keys.map((k) => LABELS[k] || k))];
  return names.length ? `Content: update ${names.join(", ")}` : "Content: update";
}
function buildError() {
  if (process.env.ADMIN_SKIP_BUILD) return null; // for testing the git flow only
  try { execSync("npm run build", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 }); return null; }
  catch (e) { return errText(e); }
}

function saveDraft(data) {
  const err = validate(data);
  if (err) return { ok: false, error: err };
  const oldC = JSON.parse(fs.readFileSync(contentPath, "utf8"));
  const msg = summarize(oldC, data);
  fs.writeFileSync(contentPath, JSON.stringify(data, null, 2) + "\n");
  execFileSync(process.execPath, [path.join(here, "generate-data.mjs")], { cwd: root, stdio: "ignore" });
  const branch = git("rev-parse", "--abbrev-ref", "HEAD");
  if (branch !== DRAFT) return { ok: false, error: `Saved on this computer, but you are on "${branch}". In the project folder run: git checkout ${DRAFT}` };
  if (!git("status", "--porcelain", "--", ...CONTENT_FILES)) return { ok: true, message: "No changes to save." };
  const buildErr = buildError();
  if (buildErr) return { ok: false, error: "Build failed, so nothing was pushed.\n" + buildErr };
  git("add", "--", ...CONTENT_FILES);
  git("commit", "-m", msg);
  git("fetch", "origin");
  if (remoteHas(DRAFT)) git("pull", "--rebase", "origin", DRAFT);
  git("push", "-u", "origin", DRAFT);
  return { ok: true, message: `Saved and pushed to ${DRAFT}. The preview updates in about a minute.` };
}

function publish() {
  const branch = git("rev-parse", "--abbrev-ref", "HEAD");
  if (git("status", "--porcelain", "--untracked-files=no")) return { ok: false, error: "You have uncommitted changes. Save first, then publish." };
  git("fetch", "origin");
  if (!remoteHas(DRAFT)) return { ok: false, error: `Your "${DRAFT}" branch is not on GitHub yet. Click save once first (it creates the branch), or run: git push -u origin ${DRAFT}` };
  if (!remoteHas(LIVE)) return { ok: false, error: `Your "${LIVE}" branch is not on GitHub. Check the repository on GitHub.` };
  if (git("rev-list", "--count", `origin/${DRAFT}..${DRAFT}`) !== "0") return { ok: false, error: "Your draft has commits that are not pushed yet. Save first, then publish." };
  git("checkout", LIVE);
  try {
    git("pull", "--ff-only", "origin", LIVE);
    git("merge", "--no-ff", DRAFT, "-m", "Publish content to live site");
    git("push", "origin", LIVE);
    return { ok: true, message: "Published. Your live site updates in about a minute." };
  } catch (e) {
    try { git("merge", "--abort"); } catch {}
    try { git("reset", "--hard", `origin/${LIVE}`); } catch {} // local main only holds our merge
    return { ok: false, error: "Publish failed. Nothing new reached GitHub.\n" + errText(e) };
  } finally {
    try { git("checkout", branch); } catch {}
  }
}

const json = (res, code, obj) => { res.statusCode = code; res.setHeader("content-type", "application/json"); res.end(JSON.stringify(obj)); };
const file = (res, p, type) => { res.setHeader("content-type", type); res.end(fs.readFileSync(p)); };
function action(req, res, fn) {
  if (busy) return json(res, 409, { ok: false, error: "Another save is still running. Wait a moment." });
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    busy = true;
    try { json(res, 200, fn(body ? JSON.parse(body) : null)); }
    catch (e) { json(res, 500, { ok: false, error: errText(e) }); }
    finally { busy = false; }
  });
}
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") return file(res, path.join(here, "admin/index.html"), "text/html");
  if (req.method === "GET" && req.url === "/app.js") return file(res, path.join(here, "admin/app.js"), "text/javascript");
  if (req.url === "/api/content" && req.method === "GET") return json(res, 200, JSON.parse(fs.readFileSync(contentPath, "utf8")));
  if (req.url === "/api/save" && req.method === "POST") return action(req, res, saveDraft);
  if (req.url === "/api/publish" && req.method === "POST") return action(req, res, () => publish());
  res.statusCode = 404; res.end("not found");
});
server.listen(4321, "127.0.0.1", () => console.log("Admin running at http://127.0.0.1:4321 (this computer only)"));
