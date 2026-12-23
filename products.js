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
  upiId: "yourname@upi",               // TODO: your UPI ID
  upiName: "MayHem",                   // name shown in the UPI app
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
    short: "A rich, café-inspired bar with real coffee and cocoa.",
    keys: ["Shea butter", "Olive oil", "Castor oil"],
    ingredients: "Saponified Oils of Olive, Shea Butter, Coconut, Rice Bran and Castor; Distilled Water, Coffee, Sodium Hydroxide, Sodium Lactate, Fragrance, Cocoa Powder, French Pink Clay.",
    // skin benefits: the first 3 show on the product card, all show in "Ingredients & details"
    benefits: [
      "Shea butter and olive oil leave skin soft and nourished",
      "Cocoa and coffee give a rich, warm café scent",
      "French pink clay cleanses gently without stripping",
      "Castor oil adds a creamy, cushiony lather"
    ],
    goodFor: "Normal to dry skin, and anyone who loves a coffee-shop scent",
    care: "Keep it dry between uses, away from the shower spray."
  },
  {
    id: "coconut-milk-matcha",
    name: "Coconut Milk Matcha",
    weight: "100 g",
    price: 199,                        // price in ₹
    status: "available",
    images: ["images/coconut-milk-stack.webp", "images/coconut-milk-angle.webp"],
    short: "A creamy coconut milk bar with matcha and dried coconut.",
    keys: ["Coconut milk", "Olive oil", "Shea butter"],
    ingredients: "Coconut Milk, Saponified Oils of Coconut, Shea Butter, Olive, Camellia, Sweet Almond and Rice Bran, Distilled Water, Sodium Hydroxide, Sodium Lactate, Fragrance, Dried Coconut Pulp, Matcha Powder, Castor Oil.",
    benefits: [
      "Coconut milk makes it very moisturising, with a rich creamy lather",
      "Camellia and sweet almond oils leave skin silky soft",
      "Matcha green tea brings plant antioxidants",
      "Shea butter helps skin feel comfortable, not tight"
    ],
    goodFor: "Dry and normal skin, and daily use for the whole family",
    care: "Keep it dry between uses, away from the shower spray."
  }
];
