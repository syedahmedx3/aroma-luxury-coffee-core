// ─── Aroma & Co. Data Layer ───────────────────────────────────

export const MENU = [
  {
    id: 1, cat: "espresso",
    name:  { en: "Single Origin Espresso",   ar: "إسبريسو أحادي المصدر" },
    desc:  { en: "Ethiopian Yirgacheffe, natural process", ar: "يرغاشيف إثيوبي، معالجة طبيعية" },
    notes: { en: "Dark cherry · bergamot · cocoa", ar: "كرز داكن · برغموت · كاكاو" },
    price: 22, cal: 10,  tags: ["vegan", "gf"], top: true,  emoji: "☕",
  },
  {
    id: 2, cat: "espresso",
    name:  { en: "Flat White",              ar: "فلات وايت" },
    desc:  { en: "Micro-foamed milk, double ristretto", ar: "حليب مُرغَّى دقيقاً، دبل ريستريتو" },
    notes: { en: "Velvety · intense · milk-forward",    ar: "مخملي · قوي · غني بالحليب" },
    price: 26, cal: 120, tags: [],           top: true,  emoji: "☕",
  },
  {
    id: 3, cat: "espresso",
    name:  { en: "Cortado",                 ar: "كورتادو" },
    desc:  { en: "Equal espresso and steamed milk",     ar: "إسبريسو وحليب بنسب متساوية" },
    notes: { en: "Balanced · smooth · clean",           ar: "متوازن · ناعم · نظيف" },
    price: 24, cal: 80,  tags: [],           top: false, emoji: "☕",
  },
  {
    id: 4, cat: "espresso",
    name:  { en: "Oat Milk Latte",          ar: "لاتيه حليب الشوفان" },
    desc:  { en: "Double shot, creamy oat milk",        ar: "دبل شوت، حليب شوفان كريمي" },
    notes: { en: "Smooth · subtly sweet · nutty",       ar: "ناعم · حلو قليلاً · بطعم المكسرات" },
    price: 28, cal: 150, tags: ["vegan"],    top: false, emoji: "☕",
  },
  {
    id: 5, cat: "coldBrew",
    name:  { en: "Nitro Cold Brew",         ar: "نيترو كولد برو" },
    desc:  { en: "18-hour steep, nitrogen-infused on tap", ar: "نقيع 18 ساعة، مُحقَن بالنيتروجين" },
    notes: { en: "Cascading cream · dark chocolate",    ar: "كريم متدفق · شوكولاتة داكنة" },
    price: 32, cal: 15,  tags: ["vegan", "gf"], top: true, emoji: "🥤",
  },
  {
    id: 6, cat: "coldBrew",
    name:  { en: "Cold Brew Tonic",         ar: "كولد برو تونيك" },
    desc:  { en: "Cold brew over sparkling tonic",      ar: "كولد برو مع مياه التونيك الفوارة" },
    notes: { en: "Effervescent · citrusy · refreshing", ar: "فوار · حمضي · منعش" },
    price: 34, cal: 45,  tags: ["vegan", "gf"], top: false, emoji: "🥤",
  },
  {
    id: 7, cat: "coldBrew",
    name:  { en: "Vanilla Oat Cold Brew",   ar: "كولد برو فانيليا شوفان" },
    desc:  { en: "24-hour brew, vanilla oat cream",     ar: "نقيع 24 ساعة، كريم فانيليا شوفان" },
    notes: { en: "Smooth · sweet · silky",              ar: "ناعم · حلو · حريري" },
    price: 30, cal: 140, tags: ["vegan"],    top: false, emoji: "🥤",
  },
  {
    id: 8, cat: "pastries",
    name:  { en: "Almond Croissant",        ar: "كرواسان اللوز" },
    desc:  { en: "Double-baked, frangipane & almonds",  ar: "مخبوز مرتين، فرانجيبان ولوز" },
    notes: { en: "Flaky · buttery · aromatic",          ar: "هش · زبداني · عطري" },
    price: 26, cal: 380, tags: ["veg"],      top: false, emoji: "🥐",
  },
  {
    id: 9, cat: "pastries",
    name:  { en: "Dark Chocolate Tart",     ar: "تارت الشوكولاتة الداكنة" },
    desc:  { en: "72% Valrhona ganache, shortcrust",    ar: "غاناش فالرونا 72%، عجينة قصيرة" },
    notes: { en: "Intense · silky · deep cocoa",        ar: "مكثف · حريري · كاكاو عميق" },
    price: 28, cal: 340, tags: ["veg", "gf"], top: true, emoji: "🍫",
  },
  {
    id: 10, cat: "pastries",
    name:  { en: "Cardamom Knot",           ar: "عقدة الهيل" },
    desc:  { en: "Swedish-style spiced yeasted bun",    ar: "خبز سويدي بالهيل والتوابل" },
    notes: { en: "Warm spice · tender · aromatic",      ar: "توابل دافئة · طري · عطري" },
    price: 22, cal: 290, tags: ["vegan"],    top: false, emoji: "🌿",
  },
  {
    id: 11, cat: "signature",
    name:  { en: "Aroma Signature Latte",   ar: "لاتيه توقيع أروما" },
    desc:  { en: "Espresso · brown butter oat · saffron", ar: "إسبريسو · شوفان بالزبدة البنية · زعفران" },
    notes: { en: "Floral · luxurious · warming",        ar: "زهري · فاخر · دافئ" },
    price: 42, cal: 180, tags: ["vegan"],    top: true,  emoji: "✨",
  },
  {
    id: 12, cat: "signature",
    name:  { en: "Yuzu Honey Cortado",      ar: "كورتادو يوزو وعسل" },
    desc:  { en: "Ristretto · yuzu curd · honey foam",  ar: "ريستريتو · كيرد يوزو · رغوة عسل" },
    notes: { en: "Citrusy · floral · complex",          ar: "حمضي · زهري · معقد" },
    price: 44, cal: 130, tags: [],           top: false, emoji: "🍋",
  },
  {
    id: 13, cat: "signature",
    name:  { en: "Midnight Rose",           ar: "وردة منتصف الليل" },
    desc:  { en: "Charcoal espresso · rosewater · oat", ar: "إسبريسو فحمي · ماء ورد · شوفان" },
    notes: { en: "Dramatic · floral · silky",           ar: "درامي · زهري · حريري" },
    price: 46, cal: 160, tags: ["vegan"],    top: true,  emoji: "🌹",
  },
];

export const CATS = ["all", "espresso", "coldBrew", "pastries", "signature"];

export const LOCATIONS = [
  {
    id: 1, name: "Shoreditch Roastery",
    addr: "42 Boundary Street, E2 7JE",
    status: "open", busyness: "quiet",
    hours: "7:00 – 21:00", phone: "+44 20 7946 0123",
  },
  {
    id: 2, name: "Notting Hill Garden",
    addr: "18 Pembridge Road, W11 3HL",
    status: "open", busyness: "busy",
    hours: "8:00 – 20:00", phone: "+44 20 7946 0456", wait: "~15 min",
  },
  {
    id: 3, name: "Borough Market Kiosk",
    addr: "8 Southwark Street, SE1 1TL",
    status: "closed", busyness: null,
    hours: "9:00 – 18:00", phone: "+44 20 7946 0789",
  },
];

export const ORDER_HISTORY = [
  { id: "ORD-2418", date: "May 14, 2026", items: [{ id: 11, qty: 1 }, { id: 5, qty: 2 }],  total: 104 },
  { id: "ORD-2401", date: "May 9, 2026",  items: [{ id: 2,  qty: 1 }, { id: 9, qty: 1 }],  total: 54  },
  { id: "ORD-2388", date: "May 3, 2026",  items: [{ id: 13, qty: 1 }, { id: 10, qty: 2 }], total: 90  },
];
