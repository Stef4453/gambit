# Editing the Gambit catalog

The storefront reads its brands, products, prices, images, and stock from [`catalog.js`](./catalog.js). Edit that file to maintain the catalog; the JavaScript files in `js/` contain the storefront behavior. The catalog is a JSON-style object assigned to `window.GAMBIT_CATALOG`, so it loads synchronously even when you open `index.html` directly from disk.

## Add a brand

Add an entry under `brands`. Use the exact same `id` value in each product's `brand` field.

```json
{ "id": "Example Label", "focus": "Shoes and clothing" }
```

## Add a product

Copy the object from [`product-template.json`](./product-template.json) into the `products` array in `catalog.js`, then replace its sample values. Separate product objects with commas. Product `id` values must be unique. Add any new category to the top level `categories` list; the catalog filters update from that list.

Prices are numbers in euros. Set `prices.brandNew`. If `refurbishable` is `true`, also set prices for `Good`, `Great`, and `Like New`. If it is `false`, omit `prices.refurbished` and the refurbished inventory.

Use exactly one of `sizes` or `quantities` for selectable variants. Clothing and shoes normally use `sizes`; perfume uses `quantities` such as `50ml` and `100ml`. For one size, omit both lists and use `One Size` in the inventory map.

## Stock by condition, color, size, and quality

`inventory.brandNew` maps each color to its size or quantity stock. `inventory.refurbished` maps each quality rating to the same color-and-variant structure. Enter a number for every option you want to show. Use `0` or omit an option to mark it sold out.

```json
"inventory": {
  "brandNew": {
    "Black": { "S": 2, "M": 0, "L": 1 }
  },
  "refurbished": {
    "Good": { "Black": { "S": 0, "M": 1, "L": 0 } },
    "Great": { "Black": { "S": 0, "M": 0, "L": 1 } },
    "Like New": { "Black": { "S": 0, "M": 0, "L": 0 } }
  }
}
```

On a product page, unavailable conditions, qualities, colors, and sizes are disabled; the selected variant shows its live stock count. The current item cannot be saved when its selected variant is out of stock.

## Color images

Each color has its own `images` object. `front` is used for catalog cards and as the default product image. `back` is optional; when present, the product page shows Front and Back controls. Put images in `Media/products/` and use paths from the website root, for example `./Media/products/example-black-front.jpg`.

## Perfume example

Use `quantities` instead of `sizes`, then use those volume labels as keys in the inventory maps:

```json
"quantities": ["50ml", "100ml"],
"inventory": {
  "brandNew": { "Clear glass": { "50ml": 4, "100ml": 2 } }
}
```

## Open the site

You can open `index.html` directly or host the folder as a static site. The catalog script is loaded before the storefront logic on each page.

The existing catalog is an editable starter dataset. Review and replace its stock counts and prices with your actual inventory before using them as real listings.
