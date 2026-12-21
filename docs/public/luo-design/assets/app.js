/* 洛生活 V1.0 设计展示站 · 共享脚本
   依赖 mock.js（前置引入）。页面通过 <body data-page="..."> 声明当前页。 */

/* ---------- 收藏（localStorage） ---------- */
const Fav = {
  key: "luo-favs",
  all() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return []; } },
  has(id) { return this.all().includes(id); },
  toggle(id) {
    const list = this.all();
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.push(id);
    localStorage.setItem(this.key, JSON.stringify(list));
    return i < 0;
  },
};

/* ---------- 建模工具 ---------- */
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

const NAV = [
  { key: "index", href: "index.html", label: "首页", icon: "🏠" },
  { key: "finder", href: "finder.html", label: "找体验", icon: "🧭" },
  { key: "ranking", href: "ranking.html", label: "排行榜", icon: "🔥" },
  { key: "places", href: "places.html", label: "地点", icon: "📍" },
  { key: "culture", href: "culture.html", label: "洛阳文化", icon: "📜" },
  { key: "profile", href: "profile.html", label: "我的", icon: "👤" },
];

function renderShell() {
  const page = document.body.dataset.page || "";
  const header = el(`
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <span class="brand-name">洛生活</span>
          <span class="brand-city">洛阳 · 生活与文化</span>
        </a>
        <nav class="top-links">
          ${NAV.map((n) => `<a href="${n.href}" class="${n.key === page ? "active" : ""}">${n.label}</a>`).join("")}
        </nav>
      </div>
    </header>`);
  const bottom = el(`
    <nav class="bottom-nav">
      ${NAV.map((n) => `<a href="${n.href}" class="${n.key === page ? "active" : ""}"><span class="bn-icon">${n.icon}</span><span>${n.label}</span></a>`).join("")}
    </nav>`);
  const footer = el(`
    <footer class="footer">
      <div class="wrap">
        <span>洛生活 V1.0 设计展示站 · 仅用于设计评审，非最终产品</span>
        <span><a href="spec.html">设计规范</a> · 数据为模拟数据</span>
      </div>
    </footer>`);
  document.body.prepend(header, bottom);
  document.body.append(footer, el('<div class="toast" id="toast"></div>'));
}

let toastTimer = null;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- 渲染片段 ---------- */
function plate(place, extraClass) {
  return `
    <div class="plate plate-tone-${place.tone} ${extraClass || ""}">
      <span class="plate-char">${place.char}</span>
      <span class="plate-caption"><span>${place.category}</span><span>${place.priceText || ""}</span></span>
    </div>`;
}

function placeCard(place, { showFav = true } = {}) {
  const fav = showFav ? `<button class="fav-btn ${Fav.has(place.id) ? "on" : ""}" data-fav="${place.id}" title="收藏">♡</button>` : "";
  return el(`
    <a class="card" href="place-detail.html?id=${place.id}">
      ${fav}
      ${plate(place)}
      <div class="card-body">
        <div class="card-title">${place.name}</div>
        <div class="tags">${place.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="card-meta"><span>⭐ ${place.score}</span><span>${place.hours.split("（")[0]}</span><span>热度 <strong>${place.heat}</strong></span></div>
      </div>
    </a>`);
}

function placeRow(place) {
  return el(`
    <a class="row-card" href="place-detail.html?id=${place.id}">
      ${plate(place)}
      <div class="row-body">
        <div class="card-title">${place.name}</div>
        <div class="card-desc">${place.desc}</div>
        <div class="card-meta"><span>${place.priceText}</span><span>⭐ ${place.score}</span><span>${place.transport[0]}</span></div>
      </div>
    </a>`);
}

function articleCard(a) {
  return el(`
    <a class="card" href="article.html?id=${a.id}">
      ${plate({ char: a.char, tone: a.tone, category: a.type === "culture" ? "洛阳文化 · " + a.topic : "洛阳生活 · " + a.topic })}
      <div class="card-body">
        <div class="card-title">${a.title}</div>
        <div class="card-desc">${a.summary}</div>
        <div class="card-meta"><span>${a.date}</span><span class="tag tag-bronze">${a.type === "culture" ? "文化" : "生活"}</span></div>
      </div>
    </a>`);
}

function bindFavButtons(root, onChange) {
  (root || document).addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav]");
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.fav;
    const added = Fav.toggle(id);
    btn.classList.toggle("on", added);
    btn.textContent = added ? "♥" : "♡";
    toast(added ? "已加入收藏" : "已取消收藏");
    if (onChange) onChange(added, id);
  });
}

/* ---------- 找体验：规则匹配 ---------- */
function matchPlans(input) {
  const { budget, duration, interest } = input;
  const maxPrice = budget === "b0" ? 50 : budget === "b50" ? 100 : budget === "b100" ? 200 : 9999;
  const durRank = { "1h": 1, half: 2, day: 3 };
  const maxDur = durRank[duration] || 3;

  const scorePlace = (p) => {
    let s = p.score; // 基础分：口碑
    if (p.price <= maxPrice) s += 1.2; else s -= (p.price - maxPrice) / 40;
    if (p.interests.includes(interest)) s += 1.5;
    if (durRank[p.time] <= maxDur) s += 0.6; else s -= 0.8;
    return s;
  };

  const ranked = LUO.places.map((p) => ({ p, s: scorePlace(p) })).sort((a, b) => b.s - a.s);
  const pool = ranked.slice(0, 6).map((x) => x.p);

  // 组合方案：按时间容量从高分地点贪心组合
  const results = [];
  let used = new Set();
  let spend = 0;
  let minutes = 0;
  const durMinutes = { "1h": 90, half: 240, day: 420 };

  for (const p of pool) {
    const pMin = durMinutes[p.time] || 120;
    if (minutes + pMin > durMinutes[duration] * 1.35) continue;
    if (spend + p.price > maxPrice * 1.4) continue;
    if (used.has(p.id)) continue;
    used.add(p.id);
    spend += p.price;
    minutes += pMin;
    if (used.size >= (duration === "1h" ? 1 : duration === "half" ? 2 : 3)) break;
  }

  if (used.size === 0) { used.add(pool[0].p ? pool[0].p.id : LUO.places[0].id); }

  const stops = [...used].map((id) => LUO.placeById(id));
  return { stops, total: spend, interest, budget, duration };
}

/* ---------- 页面初始化入口 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  bindFavButtons(document);
  if (typeof initPage === "function") initPage();
});
