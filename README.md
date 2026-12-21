# MayHem catalog

A free, static product catalog for MayHem handmade soaps. Customers browse the bars, add them to a bag, and send the order on WhatsApp. Payment is by UPI after the order is confirmed.

## Updating the shop
Edit **`products.js`**. It holds everything customers see:
- WhatsApp number, UPI ID, delivery charges and note
- Each soap's price, stock status (`available`, `few-left`, `sold-out`, `coming-soon`), photos, description and ingredients

To add photos, put them in `images/` and list them in the product's `images: [...]`.

## Hosting
Hosted free on GitHub Pages at https://neharakshitha20.github.io/mayhem-catalog/
(repository **Settings → Pages → Deploy from a branch → `main` / root**).
