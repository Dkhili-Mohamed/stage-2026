# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start                # Start dev server (http://localhost:3000)
npm run build            # Production build + gulp license headers
npm test                 # Run tests with react-scripts
npm run build:tailwind   # Rebuild Tailwind CSS (run after changing index.css or tailwind config)
npm run install:clean    # Full clean reinstall + rebuild
```

**Important:** After modifying `src/assets/styles/index.css` or `tailwind.config.js`, run `npm run build:tailwind` to regenerate `src/assets/styles/tailwind.css`. The app imports the compiled file, not the source.

## Architecture

This is **TechSphere**, a React 17 + Tailwind CSS 2 template with two distinct sections:

### Layouts

Two layout wrappers control the shell around views:

- [src/layouts/Admin.js](src/layouts/Admin.js) — backoffice shell with `Sidebar` + `AdminNavbar` + `HeaderStats`. Mounts at `/admin/*`.
- [src/layouts/Auth.js](src/layouts/Auth.js) — auth shell with `IndexNavbar2` + `FooterSmall`. Mounts at `/auth/*`.

Standalone views (no layout wrapper): `Index`, `Articles`, `ArticleDetail`, `Evenements`, `Landing`, `Profile` — each imports its own navbar and footer directly.

### Routing

All routes are defined in [src/index.js](src/index.js). Admin sub-routes live in `Admin.js`; auth sub-routes in `Auth.js`.

| Path | Component |
|------|-----------|
| `/` | `Index` (homepage with article/event previews) |
| `/articles` | `Articles` (search + category filter) |
| `/articles/:id` | `ArticleDetail` (detail view) |
| `/evenements` | `Evenements` (search + category filter) |
| `/admin/dashboard` | `Dashboard` (charts) |
| `/admin/settings` | `Settings` |
| `/admin/tables` | `Tables` |
| `/admin/maps` | `Maps` |
| `/auth/login` | `Login` |
| `/auth/register` | `Register` |
| `/auth/forget` | `forget` (password reset) |

### Data Layer

All content is static — no API. Data lives in [src/data/](src/data/):

- `articles.js` — array of article objects: `{ id, title, author, date, readTime, category, image, excerpt, content }`
- `evenements.js` — array of event objects: `{ id, title, date, location, category, description, image }`

To connect a real backend, replace the imports in the view files with API calls. `Articles.js` and `Evenements.js` both implement client-side search and category filtering over this static data.

### Module Aliases

`src/` is the module root. All imports use bare paths:

```js
import Foo from "components/Cards/Foo.js";   // not "../../../components/..."
import data from "data/articles.js";
import "assets/styles/tailwind.css";
```

### Styling

Tailwind CSS 2 with `@tailwindcss/forms`. Custom CSS goes in `src/assets/styles/index.css` (source) which compiles to `tailwind.css` (imported by the app). Icons use Font Awesome 5 via CDN classes (`fas`, `far`, `fab`).

### Admin Charts

The admin Dashboard uses Chart.js 2.x wrapped in `CardLineChart` and `CardBarChart`. Chart instances are managed with `useRef` + `useEffect` inside those card components.
