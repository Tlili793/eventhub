# EventHub — Event Catalog

A client-side Angular 21 application for a student association to browse activities (workshops, talks, meetups, competitions, sports), view their details, filter the catalog and manage a selection of favorites. All data is defined in TypeScript; no API, database or authentication is needed.

## Versions used

- Angular / Angular CLI: 21.2.x (`@angular/core` 21.2.28, `@angular/cli` 21.2.34)
- TypeScript: 5.9.3
- Node.js: 22.22.3, npm: 10.9.8
- Unit tests: Vitest 4.1.12 (`ng test`)

## Installation and run

```bash
cd eventhub
npm install
npm start
```

Open `http://localhost:4200/`. The empty URL redirects to `/events`.

If `npm install` fails on npm 10.x with an Arborist peer-dependency error while regenerating `package-lock.json`, use `npm install --legacy-peer-deps` once.

Other commands:

```bash
npm run build   # production build (includes TypeScript and template checking)
npm test        # unit tests
```

## Component structure

All components are standalone and located in `src/app/components/`.

- **App** (`src/app/app.ts`): root component that renders the header, `<router-outlet>` and footer.
- **Header** (`components/header/`): displays the EventHub title and the main navigation menu, highlighting the active route with `routerLinkActive`.
- **EventList** (`components/event-list/`): owns the 8-event dataset in Signals, computes the filtered list and favorites counter, renders the catalog with `@for`/`@empty` and handles category filtering and favorite toggling.
- **EventCard** (`components/event-card/`): receives one event and its favorite state via `input()`, formats data with pipes, and emits favorite clicks with `output()` plus a "View details" link.
- **EventDetails** (`components/event-details/`): reads the `:id` route parameter via `input()` with `withComponentInputBinding()` and displays the matching event or a "Event not found" message.
- **About** (`components/about/`): presentation page loaded lazily through `loadComponent()` so its JavaScript chunk is fetched only on first navigation to `/about`.
- **NotFound** (`components/not-found/`): fallback page for the `**` route with a link back to the catalog.

Data shape: `src/app/event.model.ts` defines the `Event` interface; local illustrations live in `public/assets/*.svg`.

## Features completed

- Angular 21 standalone architecture with separate TypeScript, HTML and CSS files per component.
- Signals: `signal()`, `computed()`, `set()` and `update()` for events, selected category, favorites and favorites counter.
- Data binding: interpolation, `[src]`/`[alt]`/`[class.active]`/`[attr.aria-pressed]` property binding, `(click)` event binding.
- Control flow: `@for (...; track event.id)` with `@empty` showing "No events available", `@if`/`@else` for favorites, free price and missing events; `date`, `currency` and `uppercase` pipes.
- Parent/child communication: `input()` and `output()` between `EventList` and `EventCard`.
- Routing: `provideRouter()` with `withComponentInputBinding()`, `/events`, `/events/:id`, `/about` (lazy `loadComponent()`), `**`, redirect from `''` to `/events`, `routerLink` and `routerLinkActive`.
- Dataset of 8 events, 5 categories, 3 free events.
- Responsive card grid, sticky header, active-link and favorite states for desktop and mobile.

## Manual test checklist

1. Initial display: `/` redirects to `/events` and shows 8 cards.
2. Category filter: selecting a category shows only matching cards.
3. Empty list: enable "Favorites" with no favorites selected (or a category with no favorites) to see "No events available".
4. Favorites: add/remove a favorite; button state and counter update.
5. Details: click "View details" to open `/events/:id` with the right event.
6. Non-existent id: open `/events/999` to see "Event not found".
7. Active link: `Events` / `About` highlights the current page.
8. Unknown URL: open `/does-not-exist` to see the 404 page.
9. Lazy loading: open DevTools → Network, reload, then navigate to `/about` and confirm a new deferred JavaScript chunk is requested.

## Screenshots

Capture 2–4 screenshots and place them in `docs/screenshots/`, then embed them below:

1. `docs/screenshots/01-event-catalog.png` — initial `/events` catalog on desktop.
2. `docs/screenshots/02-filtered-favorites.png` — category or favorites filter with the favorites counter.
3. `docs/screenshots/03-event-details.png` — `/events/1` details page.
4. `docs/screenshots/04-about-lazy-load.png` — `/about` with the Network tab showing the lazy chunk.

![Event catalog](docs/screenshots/01-event-catalog.png)
![Filtered favorites](docs/screenshots/02-filtered-favorites.png)
![Event details](docs/screenshots/03-event-details.png)
![About page and lazy chunk](docs/screenshots/04-about-lazy-load.png)
