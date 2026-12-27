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

const slug = p => "p-" + p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
let kind = "All";
function list() {
  const q = $("#q").value.trim().toLowerCase();
  const found = PROJECTS.filter(p => (kind === "All" || p.kind === kind) &&
    [p.name, p.summary, p.about, p.kind, p.type, p.status, ...(p.languages || []), ...(p.tools || []), ...(p.features || [])].join(" ").toLowerCase().includes(q));
  $("#list").innerHTML = found.map(p => `<li><a href="#${slug(p)}">${icon(p.icon)}<b>${safe(p.name)}</b><small>${safe(p.summary)}</small></a></li>`).join("");
  $("#empty").hidden = found.length > 0;
  $("#kinds").innerHTML = ["All", ...new Set(PROJECTS.map(p => p.kind))]
    .map(k => `<button aria-pressed="${k === kind}" data-kind="${k}">${k}</button>`).join("");
}
$("#q").oninput = list;
$("#kinds").onclick = e => {
  const k = e.target.dataset.kind;
  if (!k) return;
  kind = k; list(); $(`[data-kind="${k}"]`).focus();
};
list();

// A project opens in place, and the browser's Back button closes it.
let left = 0, open = false;
function route() {
  const p = PROJECTS.find(p => "#" + slug(p) === location.hash);
  if (p && !open) left = scrollY;
  const closing = open && !p;
  open = !!p;
  $("#home").hidden = open; $("#detail").hidden = !open;
  if (p) {
    const repoUrl = p.repo || p.link || "";
    const candidates = [
      ...(p.live ? [{ label: p.liveLabel || "Live project", url: p.live }] : []),
      ...(Array.isArray(p.links) ? p.links : []),
      ...(repoUrl ? [{ label: "GitHub repository", url: repoUrl }] : [])
    ];
    const seen = new Set();
    const links = candidates.filter(item => item?.url && !seen.has(item.url) && seen.add(item.url));
    const meta = [
      ["Project type", p.type],
      ["Status", p.status],
      ["Languages", (p.languages || []).join(", ")],
      ["Tools and frameworks", (p.tools || []).join(", ")],
      ["Build", p.build]
    ].filter(([, value]) => typeof value === "string" && value.trim());
    const metaHtml = meta.map(([label, value]) => `<dt>${safe(label)}</dt><dd>${safe(value)}</dd>`).join("");
    const features = Array.isArray(p.features) ? p.features : [];
    const featureHtml = features.length
      ? `<section class="project-section"><h2>Features</h2><ul class="project-features">${features.map(item => `<li>${safe(item)}</li>`).join("")}</ul></section>`
      : "";
    const shots = Array.isArray(p.screenshots) ? p.screenshots : [];
    const screenshotHtml = shots.length
      ? `<section class="project-section"><h2>Screenshots</h2><div class="project-screenshots">${shots.map(item => {
          const shot = typeof item === "string" ? { src: item, alt: p.name, caption: "" } : item;
          return `<figure><img src="${safe(shot.src)}" alt="${safe(shot.alt || p.name)}" loading="lazy">${shot.caption ? `<figcaption>${safe(shot.caption)}</figcaption>` : ""}</figure>`;
        }).join("")}</div></section>`
      : "";
    const linkHtml = links.map(item => `<a class="open" href="${safe(item.url)}" target="_blank" rel="noopener noreferrer">${safe(item.label || "Open link")}</a>`).join("");
    $("#detail").innerHTML = `<a class="back" href="#work">${icon("back")}Projects</a><h1 tabindex="-1">${safe(p.name)}</h1>
      <p>${safe(p.summary)}</p><p>${safe(p.about)}</p>
      ${metaHtml ? `<dl>${metaHtml}</dl>` : ""}
      ${featureHtml}${screenshotHtml}
      ${linkHtml ? `<div class="project-links">${linkHtml}</div>` : ""}`;
    scrollTo({ top: 0, behavior: "instant" });
    $("#detail h1").focus({ preventScroll: true });
  } else if (closing) {
    if (location.hash === "#work") scrollTo({ top: left, behavior: "instant" });
    else $(location.hash || "#top")?.scrollIntoView();
  }
}
addEventListener("hashchange", route);
route();
