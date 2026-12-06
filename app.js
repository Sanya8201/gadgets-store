// ============================================================
//  Логика страниц: главная, каталог, товар
// ============================================================

const S = window.SHOP || {};
const LOCAL_PRODUCTS = Array.isArray(window.DEMO_PRODUCTS) ? window.DEMO_PRODUCTS : [];
let PRODUCTS = LOCAL_PRODUCTS;
const PAGE = document.body.dataset.page || "";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const ICONS = {
  "Телефоны": '<rect x="7" y="2" width="10" height="20" rx="2.5"/><line x1="10.5" y1="18" x2="13.5" y2="18"/>',
  "Ноутбуки": '<rect x="3" y="5" width="18" height="11" rx="1.6"/><path d="M2 19h20"/>',
  "Наушники": '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="14" width="4.5" height="6" rx="2"/><rect x="17" y="14" width="4.5" height="6" rx="2"/>',
  "Часы": '<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M9 7V3.5h6V7M9 17v3.5h6V17"/>',
  "Планшеты": '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
  "Аксессуары": '<path d="M8 3v5a4 4 0 0 0 8 0V3"/><path d="M12 12v9"/>'
};

function escapeAttr(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function fmtPrice(n) {
  return `${Number(n).toLocaleString("ru-RU")} ₽`;
}

function plural(n, one, few, many) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

function firstImage(p) {
  return Array.isArray(p.images) && p.images.length ? p.images[0] : "";
}

// Фото из Sanity отдаются сразу в одном размере и формате:
// 800x800, без обрезки, WebP. Новые загрузки клиента подтянутся такими же.
function imageUrl(src) {
  if (!src) return "";
  if (String(src).indexOf("cdn.sanity.io") === -1) return src;
  const sep = String(src).indexOf("?") === -1 ? "?" : "&";
  return `${src}${sep}w=800&h=800&fit=max&fm=webp&q=82`;
}

function placeholder(p, extra = "") {
  const icon = ICONS[p.category] || ICONS["Телефоны"];
  return `<div class="ph ${extra}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>Фото товара</span></div>`;
}

function media(p) {
  const src = firstImage(p);
  return src
    ? `<img src="${imageUrl(src)}" alt="${escapeAttr(p.name)}" loading="lazy">`
    : placeholder(p);
}

function cardHTML(p) {
  const meta = [p.memory, p.color].filter(Boolean).join(" · ");
  const badge = p.badge ? `<span class="card__badge">${p.badge}</span>` : "";
  const old = p.oldPrice ? `<span class="card__old">${fmtPrice(p.oldPrice)}</span>` : "";
  const stock = p.stock
    ? `<span class="card__stock">В наличии</span>`
    : `<span class="card__stock card__stock--out">Под заказ</span>`;

  return `<a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
    <div class="card__media">${media(p)}${badge}</div>
    <div class="card__body">
      <span class="card__brand">${p.brand}</span>
      <h3 class="card__name">${p.name}</h3>
      ${meta ? `<p class="card__meta">${meta}</p>` : ""}
      ${stock}
      <div class="card__foot">
        <div class="card__prices">
          <span class="card__price">${fmtPrice(p.price)}</span>
          ${old}
        </div>
        <span class="card__btn">Подробнее</span>
      </div>
    </div>
  </a>`;
}

// ─── Главная ─────────────────────────────────────────────────
function initHome() {
  const rail = $("#rail");
  if (rail) {
    rail.innerHTML = PRODUCTS.filter((p) => p.hit).slice(0, 8).map(cardHTML).join("");
  }

  const tiles = $("#catTiles");
  if (tiles) {
    tiles.innerHTML = (S.categories || []).map((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat).length;
      return `<a class="cat-tile" href="catalog.html?cat=${encodeURIComponent(cat)}">
        <span class="cat-tile__icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[cat] || ""}</svg></span>
        <span class="cat-tile__name">${cat}</span>
        <span class="cat-tile__count">${count} ${plural(count, "товар", "товара", "товаров")}</span>
        <span class="cat-tile__arrow">
          <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
        </span>
      </a>`;
    }).join("");
  }
}

// ─── Каталог ─────────────────────────────────────────────────
function initCatalog() {
  const params = new URLSearchParams(location.search);
  const cats = S.categories || [];

  let cat = params.get("cat") || "Все";
  if (cat !== "Все" && !cats.includes(cat)) cat = "Все";

  const allBrands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
  let brand = params.get("brand") || "Все";
  if (brand !== "Все" && !allBrands.includes(brand)) brand = "Все";

  const state = {
    cat,
    brand,
    q: params.get("q") || "",
    sort: params.get("sort") || "popular"
  };

  const grid = $("#grid");
  const tabs = $("#tabs");
  const chips = $("#brandChips");
  const countEl = $("#count");
  const emptyEl = $("#empty");
  const sortEl = $("#sort");
  const noteEl = $("#searchNote");

  sortEl.value = state.sort;

  function updateURL() {
    const p = new URLSearchParams();
    if (state.cat !== "Все") p.set("cat", state.cat);
    if (state.brand !== "Все") p.set("brand", state.brand);
    if (state.q) p.set("q", state.q);
    if (state.sort !== "popular") p.set("sort", state.sort);
    const qs = p.toString();
    try {
      history.replaceState(null, "", "catalog.html" + (qs ? "?" + qs : ""));
    } catch {
      // при открытии без сервера (file://) история может быть недоступна
    }
  }

  function getList() {
    const q = state.q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.cat !== "Все" && p.category !== state.cat) return false;
      if (state.brand !== "Все" && p.brand !== state.brand) return false;
      if (q) {
        const hay = [p.name, p.brand, p.category, p.memory, p.color]
          .filter(Boolean).join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    else list.sort((a, b) => Number(b.hit || 0) - Number(a.hit || 0));

    return list;
  }

  function renderTabs() {
    tabs.innerHTML = ["Все", ...cats].map((c) => `
      <button class="tab${c === state.cat ? " is-active" : ""}" type="button"
        role="tab" aria-selected="${c === state.cat}" data-cat="${c}">${c}</button>
    `).join("");
  }

  function renderChips() {
    const brands = ["Все", ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))];
    chips.innerHTML = brands.map((b) => `
      <button class="chip${b === state.brand ? " is-active" : ""}" type="button" data-brand="${b}">${b}</button>
    `).join("");
  }

  function render() {
    const list = getList();
    grid.innerHTML = list.map(cardHTML).join("");
    emptyEl.hidden = list.length > 0;

    countEl.textContent = list.length
      ? `${list.length} ${plural(list.length, "товар", "товара", "товаров")}`
      : "";

    if (state.q) {
      noteEl.hidden = false;
      noteEl.innerHTML = `Поиск: «${escapeAttr(state.q)}» <a href="#" id="clearSearch">сбросить</a>`;
      const link = $("#clearSearch");
      if (link) link.addEventListener("click", (e) => {
        e.preventDefault();
        state.q = "";
        render();
        updateURL();
      });
    } else {
      noteEl.hidden = true;
      noteEl.textContent = "";
    }
  }

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    state.brand = "Все";
    state.q = "";
    const headerSearch = document.querySelector(".search input");
    if (headerSearch) headerSearch.value = "";
    renderTabs();
    renderChips();
    render();
    updateURL();
  });

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.brand = btn.dataset.brand;
    renderChips();
    render();
    updateURL();
  });

  sortEl.addEventListener("change", () => {
    state.sort = sortEl.value;
    render();
    updateURL();
  });

  $("#resetBtn").addEventListener("click", () => {
    state.cat = "Все";
    state.brand = "Все";
    state.q = "";
    state.sort = "popular";
    sortEl.value = "popular";
    renderTabs();
    renderChips();
    render();
    updateURL();
  });

  renderTabs();
  renderChips();
  render();

  // Заголовок раздела по категории
  const titleEl = $("#catalogTitle");
  if (titleEl) titleEl.textContent = state.cat === "Все" ? "Каталог" : state.cat;
}

// ─── Страница товара ─────────────────────────────────────────
function initProduct() {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find((x) => x.id === id);
  const wrap = $("#productWrap");

  if (!p) {
    wrap.innerHTML = `<div class="notice">
      <h1>Товар не найден</h1>
      <p>Возможно, ссылка устарела. В каталоге есть другие товары.</p>
      <a class="btn btn--accent btn--lg" href="catalog.html">Перейти в каталог</a>
    </div>`;
    return;
  }

  document.title = `${p.name} — ${S.name || "Гаджеты"}`;

  const crumb = $("#crumbName");
  if (crumb) crumb.textContent = p.name;

  const crumbCat = $("#crumbCat");
  if (crumbCat) {
    crumbCat.textContent = p.category;
    crumbCat.href = `catalog.html?cat=${encodeURIComponent(p.category)}`;
  }

  $("#productBrand").textContent = p.brand;
  $("#productName").textContent = p.name;
  $("#productPrice").textContent = fmtPrice(p.price);

  const oldEl = $("#productOld");
  if (p.oldPrice) {
    oldEl.textContent = fmtPrice(p.oldPrice);
    oldEl.hidden = false;
  } else {
    oldEl.hidden = true;
  }

  $("#productStock").innerHTML = p.stock
    ? '<span class="dot-ok"></span> В наличии'
    : '<span class="dot-out"></span> Под заказ';

  const specs = [
    ["Бренд", p.brand],
    ["Категория", p.category],
    ["Память", p.memory],
    ["Цвет", p.color]
  ].filter(([, v]) => v);

  $("#productSpecs").innerHTML = specs
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");

  $("#productCall").href = `tel:${S.phone || ""}`;
  const text = encodeURIComponent(`Здравствуйте! Интересует ${p.name}. Есть в наличии?`);
  $("#productWa").href = `https://wa.me/${S.whatsapp || ""}?text=${text}`;

  const imgs = p.images && p.images.length ? p.images : [null];
  let index = 0;

  function renderGallery() {
    const src = imgs[index];
    $("#galleryStage").innerHTML = src
      ? `<img src="${imageUrl(src)}" alt="${escapeAttr(p.name)}">`
      : placeholder(p, "ph--lg");

    $("#galleryCounter").textContent = imgs.length > 1 ? `${index + 1} / ${imgs.length}` : "";
    $("#prevBtn").hidden = imgs.length <= 1;
    $("#nextBtn").hidden = imgs.length <= 1;

    $("#galleryThumbs").innerHTML = imgs.length > 1
      ? imgs.map((s, i) => `<button class="thumb${i === index ? " is-active" : ""}" type="button" data-index="${i}" aria-label="Фото ${i + 1}">
          ${s ? `<img src="${imageUrl(s)}" alt="">` : `<span class="thumb__ph"></span>`}
        </button>`).join("")
      : "";
  }

  function step(dir) {
    index = (index + dir + imgs.length) % imgs.length;
    renderGallery();
  }

  $("#prevBtn").addEventListener("click", () => step(-1));
  $("#nextBtn").addEventListener("click", () => step(1));
  $("#galleryThumbs").addEventListener("click", (e) => {
    const t = e.target.closest(".thumb");
    if (!t) return;
    index = Number(t.dataset.index);
    renderGallery();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  renderGallery();

  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const relEl = $("#related");
  if (relEl) relEl.innerHTML = related.map(cardHTML).join("");
  const relWrap = $("#relatedWrap");
  if (relWrap) relWrap.hidden = related.length === 0;
}

// ─── Загрузка товаров ────────────────────────────────────────
async function loadProducts() {
  if (typeof window.loadGadgetsFromSanity !== "function") return LOCAL_PRODUCTS;
  try {
    const items = await window.loadGadgetsFromSanity();
    if (Array.isArray(items) && items.length) return items;
  } catch (err) {
    console.warn("Sanity недоступна, показываю локальный каталог:", err);
  }
  return LOCAL_PRODUCTS;
}

// ─── Запуск ──────────────────────────────────────────────────
(async function start() {
  if (PAGE === "product") {
    const nameEl = $("#productName");
    if (nameEl) nameEl.textContent = "Загрузка…";
  }

  PRODUCTS = await loadProducts();

  if (PAGE === "home") initHome();
  if (PAGE === "catalog") initCatalog();
  if (PAGE === "product") initProduct();
})();
