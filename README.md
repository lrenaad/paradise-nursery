# Paradise Nursery Shopping Application

Paradise Nursery is a React shopping application for an indoor plant nursery.
Customers can explore nine plants in three categories, add plants to a Redux cart,
change quantities, delete items, and see the total number and cost of their plants.

This is an original course-project implementation with local vector illustrations.
Checkout displays a coming-soon message; it does not process payments or orders.

## Requirements

- Node.js `22.22.2+` on the 22.x line, `24.15+` on the 24.x line, or `26+`.
  The complete build and test toolchain was checked on Node.js `24.17.0`.
  `.nvmrc` records that tested version. Vite alone accepts older Node versions,
  but the pinned test dependencies require the newer versions listed here.
- npm (included with Node.js).
- React, React DOM, Redux Toolkit, React Redux, and Vite (installed by npm).

## Run locally or in IBM Skills Network Labs

Open a terminal inside this project directory:

```bash
npm ci
npm run dev -- --port 5173
```

Open `http://localhost:5173`. In Skills Network Labs, use the environment's
application preview / Launch Application control with port `5173` after the server
reports that it is ready. This project binds the development server to `0.0.0.0`
so the lab proxy can reach it. Check `node --version` first: the actual hosted lab
runtime has not been inspected or tested as part of this local implementation.
If the lab already provides `nvm`, select the tested version with `nvm install`
and `nvm use` from this directory before running `npm ci`. Otherwise use a lab
runtime that satisfies the version requirements rather than ignoring engine warnings.

On Windows PowerShell, use `npm.cmd` in place of `npm` if script execution policy
blocks `npm.ps1`. No global packages are required.

## Test and build

```bash
npm test
npm run build
npm run preview -- --port 4173
```

The local verification completed with 10 tests passing and a successful production
build. A real browser check also verified product images, disabled Add to Cart
buttons, the cart count, a total change from `$46.00` to `$74.00` after increasing
Monstera quantity, and the coming-soon Checkout message. See `VERIFICATION.md`.

Tests cover cart arithmetic, invalid quantities, duplicate product handling,
deletion, navigation, Add to Cart states, quantity controls, the checkout notice,
and empty-cart recovery. `npm run build` generates `dist/`.

## Main files

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Landing page, company name, navigation, cart count, Get Started |
| `src/AboutUs.jsx` | Information about Paradise Nursery |
| `src/App.css` | Responsive styling and landing-page background image |
| `src/ProductList.jsx` | Grouped product cards and Add to Cart behavior |
| `src/CartSlice.jsx` | `addItem`, `removeItem`, `updateQuantity`, and totals |
| `src/CartItem.jsx` | Cart items, quantity controls, subtotals, total, Checkout |
| `src/store.js` | Redux Toolkit store configuration |
| `src/data/plants.js` | Nine unique plants, three categories, prices, images |
| `src/assets/` | Local SVG plant illustrations and greenhouse background |

Cart data stays in memory. Refreshing the page starts a new cart. All prices are
displayed in USD. Totals are calculated in integer cents before formatting.

## Submission preparation

The inspected Skills Network form requests seven public GitHub **file** URLs:

1. `README.md`
2. `src/AboutUs.jsx`
3. `src/App.css`
4. `src/App.jsx`
5. `src/CartSlice.jsx`
6. `src/ProductList.jsx`
7. `src/CartItem.jsx`

The project is published at [lrenaad/paradise-nursery](https://github.com/lrenaad/paradise-nursery)
with the owner's approval. `submission-files.txt` lists the seven verified public
file URLs containing `/blob/main/`. The inspected form asks for URLs, not screenshots.
Check the complete official lab rubric before submission; only the seven visible
submission prompts were inspected. Review the source and applicable assessment
rules before representing the work as your own.

## Reference documentation

- [Vite guide](https://vite.dev/guide/)
- [Redux Toolkit quick start](https://redux-toolkit.js.org/tutorials/quick-start)
- [React documentation](https://react.dev/learn)
