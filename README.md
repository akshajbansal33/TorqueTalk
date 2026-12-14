# Torque Talk — Luxury Automotive Discovery, Comparison & Finance Platform

Torque Talk is a modern React 19 + Vite 8 single-page application (SPA) for exploring luxury and performance vehicles in India. It features dynamic filtering, side-by-side vehicle comparison, a Luxury Garage reservation cart, an interactive EMI & amortization calculator, role-based authentication, and an executive Admin Dashboard.

---

## Project Architecture

- **Routing & Code Splitting**: Built with React Router v7 (`BrowserRouter`), `React.lazy`, `Suspense` fallback (`PageLoader`), `ScrollToTop`, `ErrorBoundary`, and a wildcard 404 page (`NotFoundPage`).
- **Global State Management**:
  - `AuthContext`: Manages Customer Sign Up, Admin Login, session persistence in `localStorage`, and role-based access (`customer` vs `admin`).
  - `CarCatalogContext`: Unifies static catalog data (`src/data/cars.js`) with admin-added vehicles persisted in `localStorage`.
  - `CompareContext`: Manages up to 4 compared vehicles with `localStorage` persistence and non-blocking toast notifications.
  - `GarageContext`: Manages the Luxury Garage reservation cart, dynamic on-road tax/add-on calculations, and slide-over drawer.
  - `useUserPreferencesStore`: Custom Zustand micro-store for `recentlyViewedCars`, `savedCalculations`, and `preferredHubCity`.
- **Performance Optimizations**: Route-level lazy loading, `React.memo` on `CarCard`, `useCallback` on event handlers, and `useMemo` on context provider values and derived calculations.

---

## Folder Structure

```text
src/
├── components/
│   ├── common/               # Reusable form inputs (FormField, TextInput, CustomSelect, etc.)
│   ├── dashboard/            # Admin Dashboard modules (StatCard, FleetBreakdownChart, SavedCalculationsTable, RecentlyViewedStrip, AddCarForm)
│   ├── CarCard.jsx           # Memoized vehicle card with Compare & Garage toggles
│   ├── CarGrid.jsx           # Catalog grid with empty state & filter reset
│   ├── ErrorBoundary.jsx     # Route-level error boundary
│   ├── Header.jsx            # Sticky navigation with role-based Dashboard link
│   ├── PageLoader.jsx        # Suspense fallback loader
│   ├── ProtectedRoute.jsx    # RBAC route guard for /dashboard
│   └── ScrollToTop.jsx       # Scrolls to top on route change
├── context/
│   ├── AuthContext.jsx
│   ├── CarCatalogContext.jsx
│   ├── CompareContext.jsx
│   └── GarageContext.jsx
├── data/                     # Static automotive catalog, brands, body types, budgets, specifications
├── hooks/
│   └── useCarFilter.js       # Custom search, tab, and multi-criteria filter hook
├── pages/
│   ├── Home.jsx
│   ├── LoginPage.jsx         # Sign Up (Customer) & Admin Login page (/signup, /login)
│   ├── DashboardPage.jsx     # Admin-only Dashboard (/dashboard)
│   ├── FinancePage.jsx       # EMI calculator & amortization schedule
│   ├── CarDetailPage.jsx     # Dynamic /car/:id specification showcase
│   ├── ComparePage.jsx       # Side-by-side comparison matrix
│   ├── GaragePage.jsx        # Luxury Garage checkout & reservation summary
│   └── NotFoundPage.jsx      # 404 fallback route
├── store/
│   ├── userPreferencesStore.js
│   └── zustand.js
├── test/
│   └── setup.js              # Vitest + Testing Library setup
└── utils/
    └── finance.js            # Pure EMI & amortization calculation utilities
```

---

## Technologies Used

- **React 19** & **React DOM 19**
- **React Router DOM v7**
- **Vite 8** (with `manualChunks` vendor splitting)
- **Custom Zustand Micro-Store** + **React Context API**
- **Vitest**, **React Testing Library**, **@testing-library/jest-dom**, **@testing-library/user-event**, **jsdom**
- **oxlint** for fast static linting

---

## Authentication & Role-Based Access Control (RBAC)

- **Customer Sign Up (`/signup`)**: Customers register with Full Name, Email, Password, and Confirm Password. Duplicate emails and invalid inputs are rejected. Registered customers receive a `customer` role session and can browse, filter, compare, reserve in Luxury Garage, and save EMI plans.
- **Admin Login (`/signup`)**: Separate Admin Login section on the same page. Only authenticated admins (`role: 'admin'`) see the **Dashboard** link in the Header, access `/dashboard`, and add or remove vehicles in the catalog.
- **Route Protection**: Unauthenticated users visiting `/dashboard` are redirected to `/signup`. Authenticated customers visiting `/dashboard` are redirected to `/`.

> **Academic Demonstration Notice**: Frontend `localStorage`-based authentication is used strictly for academic demonstration. **Never expose real secrets or production credentials through `VITE_` environment variables.** Production admin authentication and authorization must be enforced on a secure backend server.

---

## Environment Variables

Copy `.env.example` to `.env.local` and adjust as needed:

```env
VITE_APP_NAME=Torque Talk
VITE_DEFAULT_CITY=Mumbai
VITE_RESERVATION_TOKEN=50000
```

---

## Development Setup & Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run unit & integration test suite
npm test

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

### Vercel
`vercel.json` is configured with SPA rewrites so direct URL refreshes (e.g., `/dashboard`, `/finance`, `/car/1`) resolve to `/index.html`:
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com) (Framework Preset: **Vite**).
3. Configure any `VITE_*` environment variables in Project Settings and deploy.

### Netlify
`netlify.toml` is configured with `npm run build`, publish directory `dist`, and `/* -> /index.html (200)` SPA fallback:
1. Connect the repository in [Netlify](https://www.netlify.com).
2. Netlify will automatically read `netlify.toml` and deploy `dist/`.
