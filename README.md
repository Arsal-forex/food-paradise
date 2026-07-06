# Food Paradise — BBQ Restaurant Website

React website with Firebase backend for online ordering.

## Phase 1 — Completed Setup

- [x] React + Vite project
- [x] Tailwind CSS design system (BBQ theme)
- [x] React Router (all page routes)
- [x] Firebase config structure
- [x] Header, Footer, Layout shell
- [x] Placeholder pages (Home, Menu, Cart, Checkout, Contact, Admin)

## Quick Start

```bash
cd "D:\Food Paradise"
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173

## Firebase Setup (do this in Firebase Console)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create project: **food-paradise**
3. Enable **Firestore Database** (production mode)
4. Enable **Authentication** → Email/Password
5. Enable **Storage**
6. Project Settings → Your apps → Add Web app
7. Copy config keys into `.env` file

### Create admin user

1. Authentication → Users → Add user (email + password)
2. Use this to log into `/admin` (Phase 6)

### Deploy Firestore rules

Copy `firebase/firestore.rules` into Firebase Console → Firestore → Rules → Publish

## Project Structure

```
src/
├── components/     Header, Footer, Layout
├── constants/      Restaurant info, order statuses
├── firebase/       Firebase init & services
├── pages/          Website pages
│   └── admin/      Admin panel pages
├── App.jsx         Routes
└── index.css       BBQ design theme
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/menu` | Menu |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/contact` | Contact |
| `/order-success` | Order confirmation |
| `/admin` | Admin Login |

## Phase 2 — Completed

- [x] Firebase menu service (fetch from Firestore)
- [x] Sample menu fallback when Firestore is empty
- [x] Full Home page (hero, intro, featured dishes, CTA)
- [x] Full Menu page (grid with image, name, price)
- [x] MenuItemCard component with Add to Cart
- [x] Cart context (localStorage) + cart badge in header
- [x] Mobile navigation in header

## Phase 3 — Completed

- [x] Full Cart page (qty +/-, remove, total, order summary)
- [x] Checkout form (name, phone, address, delivery/pickup, payment)
- [x] Place Order → saves to Firestore `orders`
- [x] Order confirmation page
- [x] Contact page with Google Map + contact form
- [x] Contact messages saved to Firestore `contactMessages`

## Phase 4 — Completed (Admin Panel)

- [x] Admin login with Firebase Authentication
- [x] Protected admin routes
- [x] View incoming orders (real-time)
- [x] Update order status: Pending → Preparing → Ready → Delivered
- [x] Add / Edit / Delete menu items
- [x] Featured toggle for Home page items

## Phase 5 — Completed (Launch Ready)

- [x] SEO page titles and meta descriptions per page
- [x] Open Graph and theme-color meta tags
- [x] 404 Not Found page
- [x] Scroll to top on page navigation
- [x] Error boundary for crash recovery
- [x] `robots.txt` for search engines
- [x] Firebase Hosting config (`firebase.json`)
- [x] Build optimization (code splitting)
- [x] Deployment guide (`DEPLOYMENT.md`)
- [x] Testing checklist (`TESTING.md`)

## Deploy to production

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for full instructions.

Quick deploy:

```bash
npm install -g firebase-tools
firebase login
copy .firebaserc.example .firebaserc
# Edit .firebaserc with your project ID
npm run deploy
```

## Admin Access

1. Create admin user in Firebase Console → Authentication → Users
2. Go to `/admin` and sign in
3. Manage orders and menu from `/admin/dashboard`

## Note

Project is located at `D:\Food Paradise`. Open this folder in Cursor to continue development.
