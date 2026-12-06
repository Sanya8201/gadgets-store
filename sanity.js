// ============================================================
//  Загрузка товаров из Sanity
//  Если projectId не указан или Sanity недоступна —
//  сайт работает на локальном products.js.
// ============================================================

(function () {
  const SHOP = window.SHOP || {};
  const PROJECT_ID = String(SHOP.sanityProjectId || "").trim();
  const DATASET = String(SHOP.sanityDataset || "production").trim();

  if (!PROJECT_ID) {
    window.loadGadgetsFromSanity = null;
    return;
  }

  const API_URL = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}`;

  const QUERY = encodeURIComponent(
    `*[_type == "gadget"] | order(order asc, name asc) {
      "id": _id,
      name,
      brand,
      type,
      memory,
      color,
      price,
      oldPrice,
      stock,
      hit,
      badge,
      order,
      "images": images[].asset->url
    }`
  );

  const TYPE_TO_CATEGORY = {
    "Смартфон": "Телефоны",
    "Ноутбук": "Ноутбуки",
    "Наушники": "Наушники",
    "Часы": "Часы",
    "Планшет": "Планшеты",
    "Аксессуар": "Аксессуары"
  };

  function normalize(items) {
    return (items || [])
      .filter((item) => item && item.name)
      .map((item, index) => {
        const images = Array.isArray(item.images) ? item.images.filter(Boolean) : [];
        return {
          id: String(item.id || item._id || index).replace(/^gadget-/, ""),
          name: String(item.name).trim(),
          brand: String(item.brand || "").trim(),
          category: TYPE_TO_CATEGORY[String(item.type || "").trim()] || "Телефоны",
          type: String(item.type || "").trim(),
          memory: String(item.memory || "").trim(),
          color: String(item.color || "").trim(),
          price: Number(item.price) || 0,
          oldPrice: Number(item.oldPrice) || 0,
          stock: item.stock !== false,
          hit: item.hit === true,
          badge: String(item.badge || "").trim(),
          order: Number(item.order) || index + 1,
          images: images.map((url) => String(url).replace(/\?.*$/, "")),
          image: images[0] || ""
        };
      });
  }

  window.loadGadgetsFromSanity = async function () {
    const response = await fetch(`${API_URL}?query=${QUERY}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Sanity HTTP " + response.status);
    const result = await response.json();
    return normalize(result.result || []);
  };
})();
