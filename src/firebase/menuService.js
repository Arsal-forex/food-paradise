import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore'
import { db } from './config'
import { SAMPLE_MENU } from '../data/sampleMenu'

function mapDoc(docSnap) {
  return { id: docSnap.id, ...docSnap.data() }
}

export async function getMenuItems() {
  try {
    const snapshot = await getDocs(collection(db, 'menuItems'))

    if (snapshot.empty) {
      return { items: SAMPLE_MENU, source: 'sample' }
    }

    const items = snapshot.docs.map(mapDoc).sort((a, b) => a.name.localeCompare(b.name))
    return { items, source: 'firebase' }
  } catch (error) {
    console.error('Failed to load menu from Firebase:', error)
    return { items: SAMPLE_MENU, source: 'sample' }
  }
}

export async function getFeaturedItems() {
  const { items, source } = await getMenuItems()
  const featured = items.filter((item) => item.featured)

  return {
    items: featured.length > 0 ? featured.slice(0, 6) : items.slice(0, 3),
    source,
  }
}

export async function getAdminMenuItems() {
  const snapshot = await getDocs(collection(db, 'menuItems'))
  return snapshot.docs.map(mapDoc).sort((a, b) => a.name.localeCompare(b.name))
}

export async function addMenuItem(data) {
  const docRef = await addDoc(collection(db, 'menuItems'), {
    name: data.name,
    price: Number(data.price),
    category: data.category || 'BBQ',
    featured: Boolean(data.featured),
    image: data.image || '',
    description: data.description || '',
  })
  return docRef.id
}

export async function updateMenuItem(id, data) {
  await updateDoc(doc(db, 'menuItems', id), {
    name: data.name,
    price: Number(data.price),
    category: data.category || 'BBQ',
    featured: Boolean(data.featured),
    image: data.image || '',
    description: data.description || '',
  })
}

export async function deleteMenuItem(id) {
  await deleteDoc(doc(db, 'menuItems', id))
}

export function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString('en-PK')}`
}
