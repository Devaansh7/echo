/*
 * VS Luxury — store settings and product catalogue.
 *
 * To add a product, copy one of the entries below and change its fields.
 *   brand     must match one of the names in BRANDS
 *   category  one of: Bags, Watches, Fragrance, Eyewear, Accessories, Drinkware, Shoes
 *   image     optional: a photo URL or a path such as "images/gucci-belt.jpg".
 *             Leave it out to show the built-in illustration instead.
 *   badge     optional: short label such as "New" or "Bestseller"
 *   was       optional: original price, shown struck through when on sale
 */

const STORE = {
  name: "VS Luxury",
  tagline: "Authentic designer pieces, curated for you",
  currency: "INR",          // any ISO code, e.g. "USD", "AED", "GBP"
  locale: "en-IN",
  // WhatsApp number in international format, digits only (e.g. "919812345678").
  // Leave empty to hide the WhatsApp enquiry buttons.
  whatsapp: "",
  email: "hello@vsluxury.example",
  instagram: "",            // e.g. "vsluxury"
};

const BRANDS = [
  { name: "Michael Kors", origin: "New York" },
  { name: "Dior",         origin: "Paris" },
  { name: "Gucci",        origin: "Florence" },
  { name: "Stanley",      origin: "Seattle" },
  { name: "Coach",        origin: "New York" },
  { name: "Prada",        origin: "Milan" },
  { name: "Versace",      origin: "Milan" },
  { name: "Burberry",     origin: "London" },
];

const PRODUCTS = [
  // Michael Kors
  { id: "mk-jet-set-tote", brand: "Michael Kors", name: "Jet Set Large Saffiano Tote", category: "Bags",
    price: 28500, was: 34000, color: "#c9a27e", badge: "Bestseller",
    description: "Structured saffiano leather tote with a top zip, interior slip pockets and gold-tone hardware. Roomy enough for a laptop." },
  { id: "mk-lexington-watch", brand: "Michael Kors", name: "Lexington Chronograph Watch", category: "Watches",
    price: 24995, color: "#d4af37",
    description: "44mm gold-tone stainless steel case and bracelet, chronograph sub-dials and crystal-set bezel." },
  { id: "mk-mercer-crossbody", brand: "Michael Kors", name: "Mercer Pebbled Crossbody", category: "Bags",
    price: 17900, color: "#3b2a24",
    description: "Compact pebbled leather crossbody with an adjustable strap and signature charm." },
  { id: "mk-jet-set-wallet", brand: "Michael Kors", name: "Jet Set Continental Wallet", category: "Accessories",
    price: 9800, color: "#e8cfc0",
    description: "Zip-around wallet with twelve card slots, a coin pocket and a phone compartment." },

  // Dior
  { id: "dior-sauvage-edp", brand: "Dior", name: "Sauvage Eau de Parfum 100ml", category: "Fragrance",
    price: 13500, color: "#2b3a55", badge: "Bestseller",
    description: "A fresh, spicy fragrance with notes of Calabrian bergamot, Sichuan pepper and vanilla." },
  { id: "dior-jadore", brand: "Dior", name: "J'adore Eau de Parfum 100ml", category: "Fragrance",
    price: 14200, color: "#e6c36a",
    description: "A luminous floral bouquet of ylang-ylang, Damascus rose and jasmine." },
  { id: "dior-book-tote", brand: "Dior", name: "Book Tote Medium Oblique", category: "Bags",
    price: 289000, color: "#1f2f4a", badge: "New",
    description: "Embroidered Oblique jacquard tote, an icon of the house, with an open top and generous interior." },
  { id: "dior-sunglasses", brand: "Dior", name: "DiorSignature S1U Sunglasses", category: "Eyewear",
    price: 38500, color: "#101010",
    description: "Rectangular acetate frames with the CD signature on the temples and 100% UV protection." },

  // Gucci
  { id: "gucci-gg-belt", brand: "Gucci", name: "GG Marmont Leather Belt", category: "Accessories",
    price: 42000, color: "#1a1a1a", badge: "Bestseller",
    description: "Smooth black leather belt with the antique gold-toned Double G buckle. 3cm width." },
  { id: "gucci-marmont-bag", brand: "Gucci", name: "GG Marmont Small Shoulder Bag", category: "Bags",
    price: 215000, color: "#7a1f2b",
    description: "Matelassé chevron leather with a heart on the back and the Double G hardware." },
  { id: "gucci-ace-sneaker", brand: "Gucci", name: "Ace Leather Sneaker", category: "Shoes",
    price: 62000, color: "#f2efe9",
    description: "White leather low-top with the green and red Web stripe and an embroidered bee." },
  { id: "gucci-bloom", brand: "Gucci", name: "Bloom Eau de Parfum 100ml", category: "Fragrance",
    price: 12900, was: 14500, color: "#e9a6b3",
    description: "A rich white floral scent of tuberose, jasmine and Rangoon creeper." },

  // Stanley
  { id: "stanley-quencher-40", brand: "Stanley", name: "Quencher H2.0 FlowState Tumbler 40oz", category: "Drinkware",
    price: 4500, color: "#e7b8c4", badge: "Trending",
    description: "Double-wall vacuum insulated tumbler with a handle, a 3-position lid and a reusable straw. Keeps drinks cold for 11 hours." },
  { id: "stanley-quencher-30", brand: "Stanley", name: "Quencher H2.0 Tumbler 30oz", category: "Drinkware",
    price: 3900, color: "#9fb8a3",
    description: "The same iconic Quencher in a 30oz size that fits most car cup holders." },
  { id: "stanley-iceflow", brand: "Stanley", name: "IceFlow Flip Straw Tumbler 30oz", category: "Drinkware",
    price: 3600, color: "#2f4b6e",
    description: "Leak-resistant flip straw lid, a built-in carry handle and 18/8 stainless steel." },
  { id: "stanley-classic-bottle", brand: "Stanley", name: "Classic Legendary Bottle 1.4L", category: "Drinkware",
    price: 5200, color: "#2e5d3a",
    description: "The original hammertone green vacuum bottle. Hot for 24 hours, cold for 24 hours." },

  // Coach
  { id: "coach-tabby-26", brand: "Coach", name: "Tabby Shoulder Bag 26", category: "Bags",
    price: 39500, color: "#b2865a", badge: "New",
    description: "Glovetanned leather with the signature C hardware and a detachable short strap." },
  { id: "coach-card-case", brand: "Coach", name: "Signature Canvas Card Case", category: "Accessories",
    price: 6900, color: "#8b6b4a",
    description: "Slim card case in signature coated canvas with four card slots." },

  // Prada
  { id: "prada-re-edition", brand: "Prada", name: "Re-Edition 2005 Re-Nylon Bag", category: "Bags",
    price: 168000, color: "#141414",
    description: "Recycled nylon shoulder bag with a detachable pouch and the enamel triangle logo." },
  { id: "prada-symbole", brand: "Prada", name: "Symbole Sunglasses", category: "Eyewear",
    price: 34500, color: "#3d3d3d",
    description: "Bold acetate cat-eye frames with the triangle logo on the temples." },

  // Versace
  { id: "versace-eros", brand: "Versace", name: "Eros Eau de Toilette 100ml", category: "Fragrance",
    price: 8900, was: 10500, color: "#2fa3a0",
    description: "Mint, green apple and tonka bean in a bold, fresh scent." },
  { id: "versace-medusa-watch", brand: "Versace", name: "Medusa Icon Watch", category: "Watches",
    price: 89000, color: "#c99b3b",
    description: "38mm case with the Medusa head on the dial and a Greca-pattern bezel." },

  // Burberry
  { id: "burberry-check-scarf", brand: "Burberry", name: "Vintage Check Cashmere Scarf", category: "Accessories",
    price: 48500, color: "#c8a77c", badge: "Bestseller",
    description: "Pure cashmere scarf in the house check with fringed edges. Made in Scotland." },
  { id: "burberry-her", brand: "Burberry", name: "Her Eau de Parfum 100ml", category: "Fragrance",
    price: 11200, color: "#d98aa6",
    description: "A fruity gourmand with notes of strawberry, raspberry and musk." },
];
