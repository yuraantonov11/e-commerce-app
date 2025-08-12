# E-Commerce App (Next.js + React)

A simple demo internet-store implementing the test assignment requirements.

Features implemented:
- Home page with products and 3 display modes: Grid 4 columns (small cards), Grid 2 columns (large cards), List view.
- Switch between views via selector; your cart and view state are managed via React Context API.
- Drag & Drop reordering of product blocks on the Home page using native HTML5 DnD (no heavy deps).
- Product detail page: /product/[id]
- Cart page: /cart with quantity update, removal and a mock checkout.
- Next.js API Routes for product data: /api/products and /api/products/[id]
- Responsive design using Tailwind CSS v4.
- Basic filtering by category and max price on the Home page.

## Getting Started

Requirements: Node 18+.

Install dependencies and start dev server:

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Notes on Architecture
- App Router (Next.js 15) is used. Global state is provided via `src/context/StoreContext.jsx` using React Context API. It stores cart, view mode, drag-order and filters.
- UI components are in `src/components/*`. The product board composes view switcher, filters, and the drag-and-drop grid/list.
- API routes live in `src/app/api/products/*` and return mock data from `src/data/products.js`.
- Pages:
  - `/` renders the product board (server imports mock data for reliability in dev/SSG).
  - `/product/[id]` shows product details and allows adding to cart.
  - `/cart` shows the cart content, lets you change quantity, remove, and run a simulated checkout.

## Rationale
- Context API was chosen for simplicity (Redux Toolkit is also a good fit, but Context suffices here).
- Native HTML5 Drag & Drop keeps the bundle minimal while meeting the requirement. For production-scale DnD, a library like `react-beautiful-dnd` could be integrated.

