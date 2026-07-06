# How to Add Menu Items to Firebase

Phase 2 loads menu from Firestore collection `menuItems`. If empty, the website shows demo BBQ items automatically.

## Add items manually in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project → **Firestore Database** → **Data** tab
3. Click **Start collection** (or **Add collection**)
4. Collection ID: `menuItems`
5. Add documents with these fields:

| Field | Type | Example |
|-------|------|---------|
| `name` | string | Chicken Tikka |
| `price` | number | 1199 |
| `category` | string | BBQ |
| `featured` | boolean | true |
| `image` | string | https://... (image URL) |
| `description` | string | Charcoal-grilled chicken... |

## Sample items to add

Copy these into Firebase (one document per item):

### 1. BBQ Mixed Platter
- name: `BBQ Mixed Platter`
- price: `2499`
- category: `BBQ`
- featured: `true`
- image: `https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80`
- description: `Chicken tikka, seekh kabab, and grilled wings served with naan.`

### 2. Chicken Tikka
- name: `Chicken Tikka`
- price: `1199`
- category: `BBQ`
- featured: `true`
- image: `https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80`
- description: `Charcoal-grilled chicken marinated in house spices.`

### 3. Beef Biryani
- name: `Beef Biryani`
- price: `899`
- category: `BBQ`
- featured: `true`
- image: `https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600&q=80`
- description: `Slow-cooked beef biryani with aromatic spices and raita.`

## After adding items

1. Refresh your website (`npm run dev`)
2. The demo banner will disappear
3. Your real menu will show on Home and Menu pages

## Notes

- `featured: true` items appear on the Home page
- Prices are in PKR (Rs.)
- Image can be a URL or Firebase Storage link (Phase 6 admin upload)
