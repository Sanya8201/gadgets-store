// Демонстрационный каталог. Цены и наличие — пример, не настоящие.
// Фото товаров — реальные, приведены к квадрату 800x800.
window.DEMO_PRODUCTS = [
  // ─── Телефоны ───────────────────────────────────────────────
  {
    id: "iphone-18-pro-max",
    name: "iPhone 18 Pro Max",
    brand: "Apple",
    category: "Телефоны",
    memory: "256 ГБ",
    color: "Бордовый",
    price: 149990,
    oldPrice: 159990,
    stock: true,
    hit: true,
    badge: "Новинка",
    images: ["images/norm/iphone18-hero.jpg", "images/norm/iphone18-colors.jpg", "images/norm/iphone18-chip.jpg"]
  },
  {
    id: "iphone-18-pro",
    name: "iPhone 18 Pro",
    brand: "Apple",
    category: "Телефоны",
    memory: "128 ГБ",
    color: "Серебристый",
    price: 119990,
    stock: true,
    hit: true,
    images: ["images/norm/iphone18-colors.jpg", "images/norm/iphone18-hero.jpg"]
  },
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    brand: "Apple",
    category: "Телефоны",
    memory: "256 ГБ",
    color: "Тёмно-синий",
    price: 119990,
    stock: true,
    hit: true,
    images: ["images/norm/iphone17-hero.jpg", "images/norm/iphone17-camera.jpg"]
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    brand: "Apple",
    category: "Телефоны",
    memory: "128 ГБ",
    color: "Голубой",
    price: 79990,
    stock: true,
    images: ["images/norm/iphone17-colors.jpg", "images/norm/iphone17-hero.jpg"]
  },
  {
    id: "galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Телефоны",
    memory: "256 ГБ",
    color: "Титановый",
    price: 109990,
    stock: true,
    hit: true,
    images: ["images/dark/samsung-s25-ultra.jpg"]
  },
  {
    id: "xiaomi-15",
    name: "Xiaomi 15",
    brand: "Xiaomi",
    category: "Телефоны",
    memory: "512 ГБ",
    color: "Чёрный",
    price: 74990,
    stock: true,
    images: ["images/dark/xiaomi-15.jpg"]
  },
  {
    id: "pixel-10-pro",
    name: "Google Pixel 10 Pro",
    brand: "Google",
    category: "Телефоны",
    memory: "256 ГБ",
    color: "Обсидиан",
    price: 89990,
    stock: false,
    images: ["images/dark/pixel-10-pro.jpg"]
  },

  // ─── Ноутбуки ───────────────────────────────────────────────
  {
    id: "macbook-air-15-m4",
    name: "MacBook Air 15\" M4",
    brand: "Apple",
    category: "Ноутбуки",
    memory: "16 ГБ / 512 ГБ",
    color: "Полночный",
    price: 119990,
    stock: true,
    hit: true,
    badge: "Новинка",
    images: ["images/dark/macbook-air-15.jpg"]
  },
  {
    id: "macbook-pro-14-m5",
    name: "MacBook Pro 14\" M5",
    brand: "Apple",
    category: "Ноутбуки",
    memory: "16 ГБ / 512 ГБ",
    color: "Серебристый",
    price: 189990,
    stock: true,
    images: ["images/dark/macbook-pro-14.jpg"]
  },
  {
    id: "asus-zenbook-14",
    name: "ASUS Zenbook 14",
    brand: "ASUS",
    category: "Ноутбуки",
    memory: "16 ГБ / 512 ГБ",
    color: "Серый",
    price: 89990,
    stock: true,
    images: ["images/dark/asus-zenbook-14.jpg"]
  },
  {
    id: "lenovo-ideapad-5",
    name: "Lenovo IdeaPad Slim 5",
    brand: "Lenovo",
    category: "Ноутбуки",
    memory: "8 ГБ / 256 ГБ",
    color: "Серый",
    price: 64990,
    stock: true,
    images: ["images/dark/lenovo-ideapad-5.jpg"]
  },

  // ─── Наушники ───────────────────────────────────────────────
  {
    id: "airpods-pro-3",
    name: "AirPods Pro 3",
    brand: "Apple",
    category: "Наушники",
    memory: "",
    color: "Белый",
    price: 24990,
    stock: true,
    hit: true,
    images: ["images/dark/airpods-pro-3.jpg"]
  },
  {
    id: "galaxy-buds-4-pro",
    name: "Samsung Galaxy Buds 4 Pro",
    brand: "Samsung",
    category: "Наушники",
    memory: "",
    color: "Чёрный",
    price: 17990,
    stock: true,
    images: ["images/dark/galaxy-buds-4-pro.jpg"]
  },
  {
    id: "sony-wh-1000xm6",
    name: "Sony WH-1000XM6",
    brand: "Sony",
    category: "Наушники",
    memory: "",
    color: "Чёрный",
    price: 34990,
    stock: true,
    images: ["images/dark/sony-wh-1000xm6.jpg"]
  },

  // ─── Часы ───────────────────────────────────────────────────
  {
    id: "watch-series-11",
    name: "Apple Watch Series 11",
    brand: "Apple",
    category: "Часы",
    memory: "42 мм",
    color: "Чёрный",
    price: 39990,
    stock: true,
    hit: true,
    images: ["images/dark/watch-series-11.jpg"]
  },
  {
    id: "galaxy-watch-8",
    name: "Samsung Galaxy Watch 8",
    brand: "Samsung",
    category: "Часы",
    memory: "40 мм",
    color: "Серебристый",
    price: 29990,
    stock: true,
    images: ["images/dark/galaxy-watch-8.jpg"]
  },

  // ─── Планшеты ───────────────────────────────────────────────
  {
    id: "ipad-air-13",
    name: "iPad Air 13",
    brand: "Apple",
    category: "Планшеты",
    memory: "256 ГБ",
    color: "Космический серый",
    price: 69990,
    stock: true,
    images: ["images/dark/ipad-air-13.jpg"]
  },
  {
    id: "ipad-pro-11",
    name: "iPad Pro 11",
    brand: "Apple",
    category: "Планшеты",
    memory: "256 ГБ",
    color: "Серебристый",
    price: 109990,
    stock: true,
    images: ["images/dark/ipad-pro-11.jpg"]
  }
];
