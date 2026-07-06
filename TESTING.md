# Testing Checklist — Food Paradise

Run through this before handing the website to your client.

## Setup

```bash
npm run dev
```

## Customer website

- [ ] **Home** — hero, intro, featured dishes load
- [ ] **Menu** — all items show with image, name, price
- [ ] **Add to Cart** — badge updates in header
- [ ] **Cart** — increase/decrease qty, remove item, total correct
- [ ] **Checkout** — form validation works (empty fields show errors)
- [ ] **Checkout** — delivery requires address, pickup does not
- [ ] **Place Order** — redirects to success page with order ID
- [ ] **Firebase** — order appears in Firestore `orders` collection
- [ ] **Contact** — map loads, form submits to `contactMessages`
- [ ] **404** — visit `/random-page` shows not found page

## Mobile (resize browser or use phone)

- [ ] Navigation works on small screens
- [ ] Menu grid looks good on mobile
- [ ] Cart and checkout forms are usable on mobile
- [ ] Phone number is tap-to-call on contact page

## Admin panel

- [ ] `/admin` — login with Firebase admin user
- [ ] Wrong password shows error
- [ ] **Orders** — new order appears in real time
- [ ] **Status** — can change Pending → Preparing → Ready → Delivered
- [ ] **Menu** — add new item, appears on public menu page
- [ ] **Menu** — edit and delete items work
- [ ] **Logout** — returns to login, `/admin/dashboard` blocked

## Production build

```bash
npm run build
npm run preview
```

- [ ] All pages work on http://localhost:4173
- [ ] No console errors on main flows
