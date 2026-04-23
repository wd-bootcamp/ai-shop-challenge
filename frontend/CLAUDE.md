# React Shop Frontend — Claude Code Workshop Demo

A polished React + Vite storefront that consumes the Spring Boot shop API.

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server → http://localhost:5174
npm run build      # production build → dist/
npm run preview    # preview production build
```

**Requires the Spring Boot backend running on port 8080:**
```bash
# In demo-projects/spring-boot-shop/
./mvnw spring-boot:run
```

## Architecture

Single-page app, no router. All view state lives in `App.jsx`.

```
App.jsx          — root: view state, cart count, toasts, nav
ProductGrid.jsx  — product listing with category filter
Cart.jsx         — cart items, order summary, checkout form
Orders.jsx       — order history with expandable rows
index.css        — global reset + keyframe animations only
```

**No external component library.** All styling is inline style objects co-located with the component that uses them. CSS custom properties are not used — all values are literal (keeps the code readable for workshop participants).

## API

All requests go to `http://localhost:8080/api` (defined as `API` constant in `App.jsx` and imported by child components).

| Endpoint | Used in |
|----------|---------|
| `GET /api/products` | ProductGrid |
| `GET /api/cart` | Cart, App (badge count) |
| `POST /api/cart/items` | ProductGrid |
| `DELETE /api/cart/items/{id}` | Cart |
| `DELETE /api/cart` | Cart |
| `POST /api/orders` | Cart |
| `GET /api/orders` | Orders |

## Design System

Dark theme. Amber accent (#f59e0b). Two fonts:
- **Playfair Display** — headings, prices, brand mark
- **Plus Jakarta Sans** — all UI text

Card backgrounds: `#0e0e12` base, `#14141a` hovered.
Borders: `rgba(255,255,255,0.05–0.08)`.

## Workshop Notes

This project is used to demonstrate:
1. **Docker sandbox** — run `claude --docker` and ask Claude to add features
2. **Playwright MCP** — Claude browses and tests the live app
3. **Subagents** — Claude spawns parallel agents for multi-file tasks

See `demo-projects/spring-boot-shop/CLAUDE.md` for full demo scripts.
