// ============================================================
//  Общие шапка и подвал для всех страниц
// ============================================================

(function () {
  const S = window.SHOP || {};
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);
  const currentCat = params.get("cat") || "";
  const q = params.get("q") || "";

  const cats = S.categories || [];
  const catLinks = cats.map((c) => {
    const active = page === "catalog" && currentCat === c ? " is-active" : "";
    return `<a class="nav__cat${active}" href="catalog.html?cat=${encodeURIComponent(c)}">${c}</a>`;
  }).join("");

  const header = `
    <div class="topbar">
      <div class="wrap topbar__in">
        <div class="topbar__left">
          <span class="topbar__city">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            ${S.city || ""}
          </span>
          <span class="topbar__sep"></span>
          <span class="topbar__hours">${S.hours || ""}</span>
        </div>
        <div class="topbar__right">
          <a class="topbar__link" href="tel:${S.phone || ""}">${S.phoneDisplay || ""}</a>
          <a class="topbar__link topbar__link--wa" href="https://wa.me/${S.whatsapp || ""}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </div>

    <header class="header">
      <div class="wrap header__in">
        <a class="logo" href="index.html">
          <span class="logo__mark">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2.5"/><line x1="10.5" y1="18" x2="13.5" y2="18"/></svg>
          </span>
          <span class="logo__text">${S.name || "ГАДЖЕТЫ"}<small>${S.tagline || "магазин техники"}</small></span>
        </a>

        <form class="search" action="catalog.html" method="get" role="search">
          <svg class="search__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
          <input type="search" name="q" value="${escapeAttr(q)}" placeholder="Найти iPhone, MacBook, наушники…" autocomplete="off" aria-label="Поиск по каталогу">
          <button class="search__btn" type="submit" aria-label="Найти">
            <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
          </button>
        </form>

        <div class="header__actions">
          <a class="btn btn--outline" href="tel:${S.phone || ""}">Позвонить</a>
          <a class="btn btn--accent" href="https://wa.me/${S.whatsapp || ""}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>

      <nav class="nav" aria-label="Категории">
        <div class="wrap nav__in">
          <a class="nav__all" href="catalog.html">
            <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
            Каталог
          </a>
          ${catLinks}
          <span class="nav__spacer"></span>
          <a class="nav__muted${page === "about" ? " is-active" : ""}" href="about.html">О магазине</a>
          <a class="nav__muted${page === "delivery" ? " is-active" : ""}" href="delivery.html">Доставка</a>
          <a class="nav__muted${page === "contacts" ? " is-active" : ""}" href="contacts.html">Контакты</a>
        </div>
      </nav>
    </header>
  `;

  const footer = `
    <footer class="footer">
      <div class="wrap footer__in">
        <div class="footer__col">
          <div class="footer__logo">${S.name || "ГАДЖЕТЫ"}</div>
          <p class="footer__muted">Демонстрационный сайт магазина техники. Цены и наличие — пример, не настоящие.</p>
        </div>
        <div class="footer__col">
          <h3>Контакты</h3>
          <a href="tel:${S.phone || ""}">${S.phoneDisplay || ""}</a>
          <a href="https://wa.me/${S.whatsapp || ""}" target="_blank" rel="noopener">WhatsApp</a>
          <span class="footer__muted">${S.hours || ""}</span>
        </div>
        <div class="footer__col">
          <h3>Каталог</h3>
          ${cats.map((c) => `<a href="catalog.html?cat=${encodeURIComponent(c)}">${c}</a>`).join("")}
        </div>
        <div class="footer__col">
          <h3>Магазин</h3>
          <a href="about.html">О магазине</a>
          <a href="delivery.html">Доставка</a>
          <a href="contacts.html">Контакты</a>
        </div>
      </div>
      <div class="wrap footer__bottom">
        <span>© 2026 ${S.name || "Гаджеты"}. Демо-версия.</span>
        <span>Сайт сделан как пример. Данные не настоящие.</span>
      </div>
    </footer>
  `;

  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");
  if (headerSlot) headerSlot.innerHTML = header;
  if (footerSlot) footerSlot.innerHTML = footer;

  // Подставляем контакты в статичные блоки страниц
  document.querySelectorAll('[data-shop-href="phone"]').forEach((a) => {
    a.href = `tel:${S.phone || ""}`;
  });
  document.querySelectorAll('[data-shop-href="whatsapp"]').forEach((a) => {
    a.href = `https://wa.me/${S.whatsapp || ""}`;
  });
  document.querySelectorAll("[data-shop-text]").forEach((el) => {
    const key = el.dataset.shopText;
    if (S[key]) el.textContent = S[key];
  });

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }
})();
