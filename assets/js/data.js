/* =============================================
   SILK · DATA
   Product catalog — EDIT HERE to add/remove items.
   Each product points to an image in assets/images/.
   ============================================= */
window.SILK_PRODUCTS = [
  {
    id: "bean-brasil",
    category: "beans",
    name: "Brasil bean",
    desc: "Jasmine, bergamot, stone fruit · 250g whole bean",
    price: "$18",
    image: "assets/images/brasil_bean.png",
    badge: "NEW"
  },
  {
    id: "merch-tote",
    category: "merch",
    name: "Tote bag SILK",
    desc: "Natural canvas | screen printed",
    price: "$22",
    image: "assets/images/tote_bag.png",
    badge: null
  },
  {
    id: "bean-colombia",
    category: "beans",
    name: "Colombia bean",
    desc: "Cocoa, red apple, brown sugar · 250g whole bean",
    price: "$20",
    image: "assets/images/colombia_bean.png",
    badge: null
  },
  {
    id: "merch-mug",
    category: "merch",
    name: "Ceramic mugs",
    desc: "Handmade mug",
    price: "$27",
    image: "assets/images/ceramic_mug.jpg",
    badge: "POPULAR"
  },
  {
    id: "gift-50",
    category: "giftcards",
    name: "Gift Card · $50",
    desc: "Digital or printed · Never expires",
    price: "$50",
    image: "assets/images/gift_card_50.png",
    badge: null
  },
  {
    id: "gift-100",
    category: "giftcards",
    name: "Gift Card · $100",
    desc: "Digital or printed · Never expires",
    price: "$100",
    image: "assets/images/shop-giftcard.svg",
    badge: null
  },
];

window.SILK_CATEGORIES = [
  { key: "all", label: "All" },
  { key: "beans", label: "Coffee beans" },
  { key: "merch", label: "Merch" },
  { key: "giftcards", label: "Gift cards" }
];
