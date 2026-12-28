# Fresh Dairy – Billing System

A responsive, browser-based billing interface for a milk shop or dairy selling **milk, khoa/khoya, curd/dahi and rabri**. The operator can change daily rates, enter customer details, add quantities, calculate totals, save bills and print a receipt.

## Features

- Daily rate editor in the **Operator panel**.
- Product pricing by litre or kilogram.
- Quantity entry supports fractional values (for example, 0.5 litre).
- Automatic line totals, subtotal and grand total.
- Optional customer name and mobile number.
- Save bills and view recent bills / today's saved sales.
- Print-ready narrow receipt layout using the device's browser print dialog.
- Responsive layout for desktop, tablet and mobile.
- No installation, server or database required for the basic version.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Click **Operator panel** and enter today's rates.
4. Add customer details (optional), then enter product quantities.
5. Click **Save bill** to save the bill in this browser, or **Print bill** to save and open the print dialog.

## Publish on GitHub Pages

1. Create a new GitHub repository, for example `dairy-billing-system`.
2. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/dairy-billing-system/`

## Printing

The **Print bill** button uses `window.print()` and opens the system/browser print dialog. Select the printer connected to the device (USB, Wi-Fi or network printer) and confirm. The website cannot silently force a printer or guarantee a permanent printer connection: browser security requires the user to choose/confirm printing. For repeat printing, set the desired printer as the operating system's default printer.

## Data storage and important limitations

- Prices and saved bills are stored in the browser's `localStorage` on the device/browser profile.
- Data is not shared between devices, browsers or staff accounts.
- Clearing browser data may delete locally stored bills and prices. Export/backup is not built into this starter version.
- This static GitHub Pages version does **not** provide secure operator login, cloud database, multi-user access, online sync, GST invoice compliance or payment gateway integration.
- Anyone who can open the site on the same browser can access its operator panel. Do not treat this as a secure staff permission system.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Application structure and interface |
| `style.css` | Responsive styling and print receipt layout |
| `script.js` | Product data, calculations, local storage, history and print logic |
| `README.md` | Setup, publishing and usage guide |
| `USER_GUIDE.md` | Day-to-day operator instructions |
| `TECHNICAL_NOTES.md` | Logic, storage keys and extension notes |

## Default rates

The starter rates are sample values only. Change them in the Operator panel before real use:
- Fresh Milk: ₹60 / litre
- Khoa / Khoya: ₹320 / kg
- Curd / Dahi: ₹80 / litre
- Rabri: ₹280 / kg

These values are examples, not market-price recommendations.
