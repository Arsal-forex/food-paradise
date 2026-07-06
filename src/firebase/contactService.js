import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from './config'

export async function submitContactMessage({ name, phone, email, message }) {
  const docRef = await addDoc(collection(db, 'contactMessages'), {
    name,
    phone,
    email: email || '',
    message,
    createdAt: serverTimestamp(),
  })
  return docRef.id
}
