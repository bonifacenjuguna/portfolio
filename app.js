const $ = s => document.querySelector(s), root = document.documentElement;
const ICONS = {
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",
  moon: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10",
  stars: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10M18 3v5M15.500 5.500h5",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4",
  folder: "M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  phone: "M7 3h10v18H7zM11 18h2",
  bot: "M5 8h14v11H5zM12 8V4M9 13v1M15 13v1",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  send: "M21 3 3 11l7 3 3 7zM10 14l11-11",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 21a7 7 0 0 1 14 0",
  back: "M20 12H4M10 6l-6 6 6 6"
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n] || ICONS.folder}"/></svg>`;
document.querySelectorAll("svg[data-i]").forEach(s => s.outerHTML = icon(s.dataset.i));

function mark() {
  document.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === root.dataset.theme));
  $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
}
document.querySelectorAll("[data-set]").forEach(b => b.onclick = e => {
  const to = b.dataset.set;
  if (to === root.dataset.theme) return;
  const apply = () => { root.dataset.theme = to; mark(); try { localStorage.setItem("theme", to); } catch {} };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const box = b.getBoundingClientRect();
  const x = e.clientX || box.x + box.width / 2, y = e.clientY || box.y + box.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const d = Math.hypot(innerWidth / 2 - x, innerHeight / 2 - y) || 1;
  for (const [k, v] of Object.entries({ x, y, r, sx: (innerWidth / 2 - x) / d * 28, sy: (innerHeight / 2 - y) / d * 28 }))
    root.style.setProperty("--" + k, v + "px");
  Object.assign($("#ring").style, { left: x - r + "px", top: y - r + "px", width: 2 * r + "px", height: 2 * r + "px" });
  document.startViewTransition(() => { apply(); root.classList.add("revealing"); })
    .finished.finally(() => root.classList.remove("revealing"));
});
mark();

const GROUPS = { Apps: "Android apps", Bots: "Telegram bots", Web: "Web tools", Desktop: "Desktop" };
const id = k => "g-" + k.toLowerCase();
const link = (l, i) => `<a ${i ? "" : 'class="main"'} href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`;
const WEB_ONLY = ["HTML", "CSS", "Batch", "VBScript", "Shell"]; // shown in details, not as filters
function item(p) {
  return `<article class="project"><h3>${p.name}</h3><p class="lead">${p.summary}</p>
    <p class="tools">${[p.status && p.status[0].toUpperCase() + p.status.slice(1), p.languages.join(", ")].filter(Boolean).join(". ")}</p>
    <ol class="flow" aria-label="How it works">${p.flow.map(f => `<li>${f}</li>`).join("")}</ol>
    ${p.screenshots?.length ? `<div class="shots">${p.screenshots.map(s => `<img src="${s}" alt="${p.name} screenshot" loading="lazy">`).join("")}</div>` : ""}
    <details><summary>Features and how it is built</summary><p>${p.about}</p>
    ${p.features?.length ? `<ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
    <p class="tools">Built with ${p.tools.join(", ")}</p>${p.build ? `<p class="tools">${p.build}</p>` : ""}</details>
    <div class="links">${p.links.map(link).join("")}</div></article>`;
}
let lang = "All";
function list() {
  const q = $("#q").value.trim().toLowerCase();
  const found = PROJECTS.filter(p => (lang === "All" || p.languages.includes(lang)) &&
    [p.name, p.summary, p.about, ...p.tools, ...p.languages, ...(p.features || [])].join(" ").toLowerCase().includes(q));
  $("#list").innerHTML = Object.keys(GROUPS).map(k => {
    const own = found.filter(p => p.kind === k);
    return own.length ? `<section id="${id(k)}"><h2>${GROUPS[k]} <span>${own.length}</span></h2>${own.map(item).join("")}</section>` : "";
  }).join("");
  $("#empty").hidden = found.length > 0;
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}
const count = k => PROJECTS.filter(p => p.kind === k).length;
$("#bar").innerHTML = `<p><b>${PROJECTS.length}</b> projects</p><div>${Object.keys(GROUPS).filter(count)
  .map(k => `<a href="#${id(k)}" style="flex-grow:${count(k)}"><i></i>${GROUPS[k].split(" ")[0]} <span>${count(k)}</span></a>`).join("")}</div>`;
$("#langs").innerHTML = ["All", ...new Set(PROJECTS.flatMap(p => p.languages).filter(l => !WEB_ONLY.includes(l)))].map(l => `<button data-lang="${l}">${l}</button>`).join("");
$("#q").oninput = list;
$("#langs").onclick = e => { if (e.target.dataset.lang) { lang = e.target.dataset.lang; list(); } };
$("#bar").onclick = () => { lang = "All"; $("#q").value = ""; list(); };
list();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
