/* ============================================================
   MayHem catalog — EDIT THIS FILE to update the shop.
   Everything customers see (prices, stock, contact, shipping)
   comes from here. No coding needed: change the values between
   the quotes / numbers, save, and upload to GitHub.
   ============================================================ */

window.SHOP = {
  brand: "MayHem",
  tagline: "A softer kind of indulgence.",
  instagram: "may_hem_20",

  // WhatsApp number with country code, digits only (e.g. "919876543210")
  whatsapp: "918939571959",            // WhatsApp number with country code

  // UPI details for payment
  upiId: "rakshithaneha9@oksbi",       // your UPI ID
  upiName: "MayHem",                   // name used in the QR code description
  upiQr: "",                           // optional: "images/upi-qr.png" once you add your QR image

  // Launch offer, shown at the top of the page with the soap + loofah photo.
  // The site can't count orders: when 5 orders are in, change  active: true  to  active: false.
  offer: {
    active: true,
    title: "Free natural loofah",
    text: "with the first 5 orders"
  },

  // Shipping (all amounts in ₹)
  shipping: {
    fee: 70,                           // flat delivery charge
    freeAbove: 500,                    // free delivery on orders above this (0 = never)
    note: "₹70 delivery, free on orders above ₹500. Delivery time is confirmed on WhatsApp."
  },
};

/* status can be: "available", "few-left", "sold-out", "coming-soon"
   Photos play as a slow animated slideshow on the product card.
   To show a looping video instead, add e.g.  video: "images/choc-coffee.mp4",
   (a short, silent clip of 3–8 seconds; the first photo is shown while it loads). */
window.PRODUCTS = [
  {
    id: "chocolate-coffee",
    name: "Chocolate Coffee",
    weight: "85 g",
    price: 199,                        // price in ₹
    status: "available",
    images: ["images/choc-coffee-stack.webp", "images/choc-coffee-bars.webp"],
    short: "Real coffee and cocoa, in a rich bar of shea butter and olive oil.",
    keys: ["Shea butter", "Olive oil", "Castor oil"],
    ingredients: "Saponified Oils of Olive, Shea Butter, Coconut, Rice Bran and Castor; Distilled Water, Coffee, Sodium Hydroxide, Sodium Lactate, Fragrance, Cocoa Powder, French Pink Clay.",
    // skin benefits: the first 3 show on the product card, all show in "Ingredients & details"
    benefits: [
      "Shea butter and olive oil, to soften skin",
      "French pink clay, for a smooth feel",
      "Castor oil, for a creamy lather",
      "Coffee and cocoa, for warmth and colour"
    ],
    goodFor: "Normal to dry skin",
    care: "Keep it dry between uses, away from the shower spray."
  },
  {
    id: "orange-sunset",
    name: "Orange Sunset",
    weight: "85 g",
    price: 199,                        // price in ₹
    status: "available",
    images: ["images/orange-sunset-four.webp", "images/orange-sunset-bars.webp", "images/orange-sunset-close.webp"],
    short: "Bright sweet orange and dried lavender, in a layered bar of kokum butter and plant oils.",
    keys: ["Kokum butter", "Olive oil", "Sweet almond oil"],
    ingredients: "Saponified Oils of Olive, Sweet Almond and Castor, Kokum Butter, Coconut Oil, Rice Bran and Sunflower Oil Blend; Distilled Water, Sodium Hydroxide, Sodium Lactate, Sweet Orange Fragrance Oil, Dried Lavender, Pink Mica, Orange Mica.",
    benefits: [
      "Kokum butter, to soften skin",
      "Olive and sweet almond oils, for a gentle feel",
      "Coconut and castor oils, for a creamy lather",
      "Dried lavender, the little dark flecks in the bar"
    ],
    goodFor: "Normal to dry skin",
    care: "Keep it dry between uses, away from the shower spray."
  },
  {
    id: "coconut-milk-matcha",
    name: "Coconut Milk Matcha",
    weight: "100 g",
    price: 199,                        // price in ₹
    status: "available",
    images: ["images/coconut-milk-stack.webp", "images/coconut-milk-angle.webp"],
    short: "Coconut milk and matcha, in a creamy bar made for dry skin.",
    keys: ["Coconut milk", "Olive oil", "Shea butter"],
    ingredients: "Coconut Milk, Saponified Oils of Coconut, Shea Butter, Olive, Camellia, Sweet Almond and Rice Bran, Distilled Water, Sodium Hydroxide, Sodium Lactate, Fragrance, Dried Coconut Pulp, Matcha Powder, Castor Oil.",
    benefits: [
      "Coconut milk, for a creamy, moisturising lather",
      "Camellia and sweet almond oils, to soften skin",
      "Shea butter, for dry skin",
      "Matcha, a natural source of antioxidants"
    ],
    goodFor: "Dry to normal skin",
    care: "Keep it dry between uses, away from the shower spray."
  },
  // The pack has its own section above the soaps, plus the moving text at the top of the page (strip: true).
  // To show it without a photo, use  images: [],
  // The free loofah is added to it automatically while the launch offer above is active.
  // To take the pack down, change its status to "sold-out".
  {
    id: "pack-of-3",
    strip: true,
    name: "Pack of 3",
    weight: "3 bars, 270 g",
    price: 539,                        // price in ₹
    status: "available",
    images: ["images/pack-stack.webp"],
    until: "2026-12-31",               // last day of the offer: the pack hides itself after this. Change the date to extend it
    untilText: "Available until New Year",
    label: "Year-end offer",
    short: "Chocolate Coffee, Orange Sunset and Coconut Milk Matcha. One bar of each, to keep or to give.",
    keys: [],
    ingredients: "",
    includes: ["chocolate-coffee", "orange-sunset", "coconut-milk-matcha"],   // the full ingredients come from these soaps
    benefits: [
      "Free delivery, included in the price"
    ],
    goodFor: "",
    care: "Keep the bars dry between uses, away from the shower spray."
  }
];
