import { useState } from 'react'
import { formatPrice } from '../firebase/menuService'
import { useCart } from '../context/CartContext'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1529193591184-b1d58069dd66?w=600&q=80'

export default function MenuItemCard({ item, showDescription = false }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-stone-800 bg-smoke transition hover:border-bbq-700">
      <div className="aspect-[4/3] overflow-hidden bg-stone-900">
        <img
          src={item.image || FALLBACK_IMAGE}
          alt={item.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE
          }}
        />
      </div>

      <div className="p-4">
        {item.category && (
          <span className="text-xs font-semibold uppercase tracking-wider text-bbq-400">
            {item.category}
          </span>
        )}
        <h3 className="mt-1 text-xl font-semibold text-stone-100">{item.name}</h3>
        {showDescription && item.description && (
          <p className="mt-2 line-clamp-2 text-sm text-stone-400">{item.description}</p>
        )}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-bbq-400">{formatPrice(item.price)}</span>
          <button
            type="button"
            onClick={handleAdd}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-bbq-600 text-white hover:bg-bbq-500'
            }`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
