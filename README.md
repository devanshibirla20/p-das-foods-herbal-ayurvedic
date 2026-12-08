# P.DAS FOODS & HERBAL AYURVEDIC SANSTHAN PVT LTD website

## Run locally

1. Install Node.js (20 or newer).
2. From this folder, run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.

## Build and preview

- `npm run build` runs the TypeScript project build and creates the production site in `dist/`.
- `npm run preview` serves that build locally.

## Deploy to GitHub Pages

Push to the `main` branch to run `.github/workflows/deploy.yml`. The workflow builds the site and deploys `dist/` to GitHub Pages. In the repository's Settings → Pages, select GitHub Actions as the deployment source.

The Vite base path is configured for this repository, so public product images and the price-list PDF also resolve on the deployed project site.

## Add or update a product

Edit the `products` array in `src/data/products.ts`. Add a stable `id`, English and Hindi names, a product category, one or more matching concern IDs, and an `accessLevel`.

- `accessLevel` accepts `consumer`, `practitioner`, or `verify`. Keep it as `verify` until the product's current label, ingredients and applicable instructions are checked.
- Product details intentionally contain no medical claims or price. Add only approved label copy and confirmed prices from the official price list.
- Available concern IDs are in `src/data/concerns.ts`. Add a new concern there and translations in both `src/i18n/en.json` and `src/i18n/hi.json`.
- Product art uses transparent cutouts in `public/images/` over CSS gradient placeholders. Replace those images when approved product photos are supplied.

## Add the price-list PDF and business details

The supplied price list is served from `public/assets/price-list.pdf`; the page viewer renders it with PDF.js, and the open/download buttons target the same file. Replace this file when you receive a new approved edition.

Search the source for `CHANGE` comments before launch. They mark remaining business information, licence/certification records, products, image assets and PDF content that need owner verification. The company name, address, phone numbers and email listed on the site were supplied by the owner.

## Notes

- English and Hindi interface copy is maintained in `src/i18n/en.json` and `src/i18n/hi.json`.
- Product, access and trust details are intentionally marked for verification. Do not remove those markers until supporting documents and current product labels are reviewed.
- Uploaded product pack shots are stored as transparent WebP cutouts in `public/images/`.
- `accessLevel` is per-product. Do not infer prescription or OTC status solely from whether a formulation is classical or patent/proprietary.
