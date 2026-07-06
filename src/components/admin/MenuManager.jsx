import { useEffect, useState } from 'react'
import {
  addMenuItem,
  deleteMenuItem,
  formatPrice,
  getAdminMenuItems,
  updateMenuItem,
} from '../../firebase/menuService'
import FormField, { inputClass } from '../FormField'
import LoadingSpinner from '../LoadingSpinner'

const emptyForm = {
  name: '',
  price: '',
  category: 'BBQ',
  description: '',
  image: '',
  featured: false,
}

export default function MenuManager() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadItems = async () => {
    try {
      const data = await getAdminMenuItems()
      setItems(data)
    } catch (err) {
      console.error(err)
      setError('Failed to load menu items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const openAddForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
    setError('')
  }

  const openEditForm = (item) => {
    setForm({
      name: item.name,
      price: String(item.price),
      category: item.category || 'BBQ',
      description: item.description || '',
      image: item.image || '',
      featured: Boolean(item.featured),
    })
    setEditingId(item.id)
    setShowForm(true)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.price) {
      setError('Name and price are required.')
      return
    }

    setSaving(true)
    setError('')

    try {
      if (editingId) {
        await updateMenuItem(editingId, form)
      } else {
        await addMenuItem(form)
      }
      await loadItems()
      setShowForm(false)
      setForm(emptyForm)
      setEditingId(null)
    } catch (err) {
      console.error(err)
      setError('Failed to save menu item.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from the menu?`)) return

    try {
      await deleteMenuItem(id)
      await loadItems()
      if (editingId === id) {
        setShowForm(false)
        setEditingId(null)
      }
    } catch (err) {
      console.error(err)
      setError('Failed to delete menu item.')
    }
  }

  if (loading) return <LoadingSpinner label="Loading menu items..." />

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-stone-500">{items.length} menu item(s)</p>
        <button type="button" onClick={openAddForm} className="btn-primary px-4 py-2 text-sm">
          + Add Menu Item
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-xl border border-stone-800 bg-smoke p-6"
        >
          <h3 className="text-lg font-semibold text-stone-100">
            {editingId ? 'Edit Menu Item' : 'Add Menu Item'}
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <FormField label="Name" id="name" required>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Chicken Tikka"
              />
            </FormField>

            <FormField label="Price (Rs.)" id="price" required>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                className={inputClass}
                placeholder="1199"
              />
            </FormField>

            <FormField label="Category" id="category">
              <input
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                placeholder="BBQ"
              />
            </FormField>

            <FormField label="Image URL" id="image">
              <input
                id="image"
                name="image"
                value={form.image}
                onChange={handleChange}
                className={inputClass}
                placeholder="https://..."
              />
            </FormField>

            <div className="sm:col-span-2">
              <FormField label="Description" id="description">
                <textarea
                  id="description"
                  name="description"
                  rows={2}
                  value={form.description}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Short description..."
                />
              </FormField>
            </div>

            <label className="flex items-center gap-2 text-sm text-stone-300">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="accent-bbq-500"
              />
              Show on Home page (Featured)
            </label>
          </div>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

          <div className="mt-4 flex gap-3">
            <button type="submit" disabled={saving} className="btn-primary px-4 py-2 text-sm disabled:opacity-60">
              {saving ? 'Saving...' : editingId ? 'Update Item' : 'Add Item'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-stone-700 px-4 py-2 text-sm text-stone-400 hover:border-stone-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-stone-800 bg-smoke p-12 text-center">
          <p className="text-stone-400">No menu items in Firebase yet. Add your first item above.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-stone-800 bg-smoke"
            >
              {item.image && (
                <img src={item.image} alt={item.name} className="h-36 w-full object-cover" />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-stone-100">{item.name}</h4>
                    <p className="text-sm text-bbq-400">{formatPrice(item.price)}</p>
                  </div>
                  {item.featured && (
                    <span className="rounded bg-bbq-900/50 px-2 py-0.5 text-xs text-bbq-300">
                      Featured
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-2 line-clamp-2 text-xs text-stone-500">{item.description}</p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(item)}
                    className="flex-1 rounded-lg border border-stone-700 py-1.5 text-xs text-stone-300 hover:border-bbq-500"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.name)}
                    className="flex-1 rounded-lg border border-stone-700 py-1.5 text-xs text-red-400 hover:border-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
