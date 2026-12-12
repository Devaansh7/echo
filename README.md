# VS Luxury — product showcase

A storefront for VS Luxury that shows designer products from Michael Kors, Dior, Gucci, Stanley, Coach, Prada, Versace and Burberry.

## Run it

Open `index.html` in a browser. There's no build step and nothing to install. To put it online, upload the folder to any static host (Netlify, GitHub Pages, Vercel).

## Features

- Product grid with filters by category and brand, plus search and sorting
- A product detail popup for each item
- A wishlist and a shopping bag, saved in the browser
- Customers can send their order by WhatsApp or email (no payment step)
- Works on phones and desktops

## Editing products and store details

Everything you'd edit is in `products.js`:

- `STORE`: store name, currency, WhatsApp number, email, Instagram
- `BRANDS`: the brands shown in the brand bar
- `PRODUCTS`: the catalogue. Each item has a brand, name, category, price, an optional sale price (`was`), a badge and a description

Products without a photo show a drawn illustration in the product's `color`. To use a real photo, put it in an `images/` folder and set `image: "images/your-photo.jpg"` on the product.

Prices and products in this file are samples. Replace them with your real stock.
