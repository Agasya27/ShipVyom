# ShipVyom Tracker

Responsive logistics tracking dashboard (Vite + React + TypeScript) where users can enter a tracking ID and view shipment status, delivery timeline, location updates, and ETA.

## Links (fill in)

- **GitHub repo**: `<YOUR_GITHUB_REPO_URL>`
- **Deployed demo**: `<YOUR_DEPLOYED_DEMO_URL>`

## Features

- **Tracking lookup**: enter a shipment tracking ID and fetch details
- **Shipment details panel**: status badge, route, last location, ETA, and “last updated”
- **Delivery timeline**: visual progress tracker (desktop stepper + mobile vertical stepper)
- **Shipments table**: sortable columns, status filter (Delivered / In Transit / Delayed), and text search
- **Loading + error states**: skeleton loading + clear not-found messaging
- **Deep links**: shareable URL via `/track/:id` (refresh-safe)
- **Responsive UI**: designed for desktop + mobile

## Sample tracking IDs

- `SV-2024-001`
- `SV-2024-002`
- `SV-2024-003`
- `SV-2024-004`
- `SV-2024-005`

## Tech stack

- React 18, TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack React Query
- Framer Motion

## Getting started

```bash
npm install
npm run dev
```

Open the app at `http://localhost:8080`.

## Scripts

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Notes

- The project uses a **mock dataset** (`src/data/shipments.ts`) behind a small **service layer** (`src/services/shipments.ts`) to simulate a real API (latency + not-found error).

# ShipVyom Tracker — Real-Time Shipment Tracking Dashboard

A responsive logistics tracking dashboard built with React, TypeScript, and TailwindCSS. Users can search for shipments by tracking ID and view real-time details including current status, delivery timeline, location updates, and estimated delivery dates.

## Features

- **Tracking Search** — Enter a tracking ID to view detailed shipment information
- **Interactive Shipments Table** — Sortable columns with animated row transitions
- **Status Filtering** — Filter shipments by Delivered, In Transit, or Delayed
- **Visual Progress Tracker** — Horizontal (desktop) and vertical (mobile) stepper showing delivery stages
- **Dark Mode** — Toggle between light and dark themes
- **Loading States** — Shimmer skeleton loaders while data loads
- **Error Handling** — Clear error messages for invalid tracking IDs
- **Responsive Design** — Optimized for both desktop and mobile devices
- **Smooth Animations** — Framer Motion powered transitions throughout

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| TailwindCSS | Utility-first styling |
| shadcn/ui | Accessible UI primitives |
| Framer Motion | Animations & transitions |
| Vitest | Unit testing |
| React Router | Client-side routing |

## Getting Started

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd vyomship-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/            # shadcn/ui primitives
│   ├── HeroSearch     # Hero section with search bar
│   ├── SearchBar      # Tracking ID input with sample chips
│   ├── ShipmentsTable # Interactive filterable/sortable table
│   ├── ShipmentDetail # Expanded shipment detail view
│   ├── ShipmentInfo   # Shipment metadata display
│   ├── ProgressTracker# Visual delivery progress stepper
│   ├── StatusBadge    # Color-coded status indicators
│   ├── StatsRow       # Summary statistics bar
│   ├── SkeletonLoader # Loading skeleton placeholders
│   ├── EmptyState     # Empty filter state
│   ├── Navbar         # App navigation bar
│   └── ThemeToggle    # Dark/light mode switch
├── data/              # Mock shipment data
├── hooks/             # Custom React hooks
├── pages/             # Route pages (Index, NotFound)
├── utils/             # Utility functions & config
└── test/              # Unit tests
```

## Sample Tracking IDs

| ID | Status |
|---|---|
| SV-2024-001 | In Transit |
| SV-2024-002 | Delivered |
| SV-2024-003 | Delayed |
| SV-2024-004 | Delivered |
| SV-2024-005 | In Transit |
