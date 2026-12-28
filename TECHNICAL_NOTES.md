# Technical Notes

## Architecture
This is a static front-end application made with vanilla HTML, CSS and JavaScript. It can be hosted on GitHub Pages without a build step.

## Product model
Each product has:
- `id`: stable internal key
- `name`: display name
- `unit`: Litre or Kg
- `icon`: visual marker
- `price`: sample default price

Edit the `PRODUCTS` array at the top of `script.js` to rename products, change units or add more products. For additional products, also ensure the initial quantity and price objects are generated from the product array (they currently are).

## Calculation
For each selected product:

`line amount = quantity × current unit rate`

`grand total = sum of all line amounts`

There are no taxes, discounts, delivery charges or rounding rules in this starter version.

## Browser storage
The app uses these `localStorage` keys:
- `freshDairyPrices`: current price map by product id.
- `freshDairyBills`: array of saved bill objects.

Bill records contain an ID, ISO date, customer details, item snapshots (name, unit, quantity, rate and amount), and total. Item snapshots preserve the rate used at the time of sale.

## Printing
The app builds a receipt in `#printArea` and calls the browser's `window.print()`. CSS hides the application interface in print mode and shows only the receipt. The browser/operating system controls printer selection.

## Production recommendations
Before using this for live business operations, consider:
1. Server-side authentication with separate operator/admin roles.
2. A database (for example PostgreSQL, MySQL or SQLite behind a server API).
3. Daily cloud backups and CSV/PDF export.
4. Invoice numbering generated on the server.
5. Tax configuration and legally reviewed invoice fields, if applicable.
6. Audit log for price changes, bill edits and cancellations.
7. Multi-device synchronisation and access controls.
8. Thermal-printer testing with the exact printer model and paper width.
