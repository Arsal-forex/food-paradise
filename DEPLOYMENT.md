# Deployment Guide — Food Paradise

Deploy the website to Firebase Hosting (recommended since you're already using Firebase).

---

## Before deploying

- [ ] `.env` has correct Firebase keys
- [ ] Firestore rules published
- [ ] Admin user created in Firebase Auth
- [ ] `npm run build` works locally
- [ ] Test order flow on `npm run preview`

---

## Step 1 — Install Firebase CLI

```bash
npm install -g firebase-tools
```

Login:

```bash
firebase login
```

---

## Step 2 — Link your Firebase project

Copy the example config:

```bash
copy .firebaserc.example .firebaserc
```

Edit `.firebaserc` and replace `your_project_id` with your real Firebase project ID.

Or run:

```bash
firebase use --add
```

---

## Step 3 — Build the website

```bash
npm run build
```

This creates the `dist/` folder with production files.

---

## Step 4 — Preview locally (optional)

```bash
npm run preview
```

Open http://localhost:4173 and test everything before going live.

---

## Step 5 — Deploy to Firebase Hosting

Deploy everything (hosting + firestore rules):

```bash
firebase deploy
```

Or deploy only hosting:

```bash
firebase deploy --only hosting
```

After deploy, Firebase gives you a live URL like:

`https://your-project-id.web.app`

---

## Step 6 — Add custom domain (optional)

1. Firebase Console → **Hosting** → **Add custom domain**
2. Follow DNS setup instructions
3. Wait for SSL certificate (can take up to 24 hours)

Update `public/robots.txt` sitemap URL with your real domain.

---

## Environment variables in production

Vite bakes `.env` values into the build at **build time**.

For production deploy:

1. Make sure `.env` has production Firebase keys before running `npm run build`
2. Rebuild and redeploy after any `.env` change

---

## Redeploy after changes

```bash
npm run deploy
```

This runs `npm run build` then `firebase deploy`.

---

## Client handover checklist

Give your client:

| Item | Details |
|------|---------|
| Website URL | `https://your-project.web.app` |
| Admin URL | `https://your-project.web.app/admin` |
| Admin email/password | Created in Firebase Auth |
| Firebase Console access | Optional — for advanced management |

### How client manages the restaurant

1. **Orders** — Log in at `/admin` → Orders tab → update status
2. **Menu** — Admin → Menu Items tab → add/edit/delete dishes
3. **Contact info** — Edit `src/constants/restaurant.js` and redeploy

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank page after deploy | Check browser console; verify `.env` keys before build |
| 404 on page refresh | `firebase.json` rewrites should point to `index.html` |
| Admin can't log in | Enable Email/Password in Firebase Auth |
| Orders not saving | Check Firestore rules are published |
