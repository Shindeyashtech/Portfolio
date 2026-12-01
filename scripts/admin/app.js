// [key, type, hint, options]. Types: text, textarea, list (comma), lines (one per line), bool, select.
const SCHEMA = {
  profile: { kind: "object", label: "Profile", fields: [
    ["name", "text"], ["title", "text", "headline"], ["roles", "list", "hero roles, comma separated"],
    ["location", "text"], ["tagline", "textarea"], ["email", "text"], ["github", "text"], ["linkedin", "text"],
    ["resume", "text", "/resume.pdf (file in public/)"], ["openToWork", "bool", "shows the green open-to-work badge"] ] },
  about: { kind: "list", label: "About paragraphs", fields: [["text", "textarea"]] },
  education: { kind: "list", label: "Education", fields: [["degree", "text"], ["school", "text"], ["short", "text", "short name"], ["years", "text"], ["grade", "text"]] },
  experience: { kind: "list", label: "Experience", fields: [["title", "text"], ["company", "text"], ["dates", "text"], ["where", "text"], ["current", "bool", "current role"], ["points", "lines", "one bullet per line"], ["tools", "list", "comma separated"]] },
  projects: { kind: "list", label: "Projects", fields: [["id", "text", "unique, e.g. sales-ai"], ["name", "text"], ["tagline", "text"], ["description", "textarea"], ["tools", "list"], ["repo", "text"], ["live", "text", "optional"], ["team", "list", "co-builders, optional"]] },
  skills: { kind: "list", label: "Skills", fields: [["group", "text", "e.g. Languages, AI / ML, Web, Tools"], ["name", "text"], ["level", "select", "", ["daily", "familiar"]], ["logo", "text", "optional logo key, e.g. python"]] },
  papers: { kind: "list", label: "Research papers", fields: [["title", "textarea"], ["venue", "text"], ["status", "text", "e.g. Submitted, under review"], ["date", "text"], ["id", "text", "manuscript ID"], ["coauthors", "list"]] },
  certifications: { kind: "list", label: "Certifications", fields: [["title", "text"], ["issuer", "text"], ["year", "text"], ["status", "select", "", ["earned", "in progress"]]] },
  posts: { kind: "list", label: "LinkedIn posts", fields: [["id", "text", "number from the embed URL"], ["urn", "select", "", ["ugcPost", "share"]], ["title", "text", "shown on the card"]] },
};
const ORDER = Object.keys(SCHEMA);
let content = null, cur = "profile", busy = false;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function fieldHtml([k, t, hint, opts], v) {
  const h = hint ? ` <small>${esc(hint)}</small>` : "";
  if (t === "bool") return `<label><input type="checkbox" data-f="${k}" ${v ? "checked" : ""}> ${k}${h}</label>`;
  if (t === "select") return `<label>${k}${h}<select data-f="${k}">${opts.map((o) => `<option ${o === v ? "selected" : ""}>${o}</option>`).join("")}</select></label>`;
  const val = t === "list" ? (v || []).join(", ") : t === "lines" ? (v || []).join("\n") : (v ?? "");
  const el = t === "textarea" || t === "lines" ? `<textarea data-f="${k}">${esc(val)}</textarea>` : `<input data-f="${k}" value="${esc(val)}">`;
  return `<label>${k}${h}</label>${el}`;
}
function cardHtml(fields, obj, actions, attr = "") {
  return `<div class="card" ${attr}>${fields.map((f) => `<div>${fieldHtml(f, obj[f[0]])}</div>`).join("")}<div class="row">${actions}</div></div>`;
}
function readCard(card, fields) {
  const o = {};
  for (const [k, t] of fields) {
    const el = card.querySelector(`[data-f="${k}"]`);
    if (t === "bool") o[k] = el.checked;
    else if (t === "list") o[k] = el.value.split(",").map((s) => s.trim()).filter(Boolean);
    else if (t === "lines") o[k] = el.value.split("\n").map((s) => s.trim()).filter(Boolean);
    else o[k] = el.value.trim();
  }
  return o;
}
function setStatus(text, color = "#3ddc84") {
  const el = document.getElementById("status");
  el.style.color = color;
  el.textContent = text;
}
function nav() {
  const items = ORDER.map((k) => {
    const v = content[k];
    return `<button class="${k === cur ? "on" : ""}" data-k="${k}">${SCHEMA[k].label} <small>${Array.isArray(v) ? v.length : ""}</small></button>`;
  }).join("");
  document.getElementById("nav").innerHTML = `<h3>Sections (${ORDER.length})</h3>${items}
    <button class="act" data-publish style="width:100%;margin-top:16px">publish to live site</button>
    <p><small>Each save pushes to the test branch (preview). Publish sends test to the live site.</small></p>
    <p><small>Projects are tied to 3 scroll stops. A 4th project needs a small code change.</small></p>`;
}
function render() {
  nav();
  const s = SCHEMA[cur], main = document.getElementById("main");
  if (s.kind === "object") {
    main.innerHTML = `<h2>${s.label}</h2>` + cardHtml(s.fields, content[cur], `<button class="act" data-save="obj">save</button>`);
    return;
  }
  const items = content[cur];
  main.innerHTML = `<h2>${s.label} <small>(${items.length})</small></h2>` +
    items.map((it, i) => cardHtml(s.fields, it, `<button class="act" data-save="${i}">save</button><button class="del" data-del="${i}">delete</button>`, `data-i="${i}"`)).join("") +
    `<h3>add new</h3>` + cardHtml(s.fields, {}, `<button class="act" data-save="new">add</button>`, `data-i="new"`);
}
async function call(url, body, label) {
  if (busy) return false;
  busy = true;
  setStatus(`${label}… this takes about a minute`, "#94a3b8");
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (j.ok) { setStatus(j.message); setTimeout(() => setStatus(""), 8000); return true; }
    setStatus(j.error, "#f87171");
    return false;
  } catch (e) {
    setStatus("Could not reach the admin. Is npm run admin still running?", "#f87171");
    return false;
  } finally {
    busy = false;
  }
}
async function persist() {
  await call("/api/save", content, "saving and pushing to test");
  render();
}
document.getElementById("nav").addEventListener("click", async (e) => {
  if (e.target.closest("[data-publish]")) {
    if (!confirm("This publishes the test branch to your live site. Continue?")) return;
    await call("/api/publish", null, "publishing to live");
    return;
  }
  const b = e.target.closest("[data-k]");
  if (!b) return;
  cur = b.dataset.k;
  render();
});
document.getElementById("main").addEventListener("click", (e) => {
  const del = e.target.closest("[data-del]"), save = e.target.closest("[data-save]");
  if (del) {
    if (!confirm("Delete this item?")) return;
    content[cur].splice(Number(del.dataset.del), 1);
    return persist();
  }
  if (save) {
    const s = SCHEMA[cur], val = readCard(save.closest(".card"), s.fields);
    if (s.kind === "object") content[cur] = val;
    else if (save.dataset.save === "new") content[cur].push(val);
    else content[cur][Number(save.dataset.save)] = val;
    persist();
  }
});
fetch("/api/content").then((r) => r.json()).then((d) => { content = d; render(); });
