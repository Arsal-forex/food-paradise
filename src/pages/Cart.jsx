import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice } from '../firebase/menuService'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1529193591184-b1d58069dd66?w=600&q=80'

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart()
  usePageTitle('Cart', 'Review your cart and proceed to checkout.')

  if (items.length === 0) {
    return (
      <div className="section-container py-16 text-center">
        <h1 className="section-title">Your Cart</h1>
        <p className="mt-4 text-stone-400">Your cart is empty. Add some BBQ favorites!</p>
        <Link to="/menu" className="btn-primary mt-8">
          Browse Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="section-container py-12">
      <h1 className="section-title">Your Cart</h1>
      <p className="mt-2 text-stone-400">{items.length} item(s) in your cart</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-xl border border-stone-800 bg-smoke p-4"
            >
              <img
                src={item.image || FALLBACK_IMAGE}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-lg object-cover"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-stone-100">{item.name}</h3>
                    <p className="text-sm text-bbq-400">{formatPrice(item.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-stone-500 hover:text-red-400"
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-700 text-stone-300 hover:border-bbq-500 disabled:opacity-40"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-700 text-stone-300 hover:border-bbq-500"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-semibold text-stone-200">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-xl border border-stone-800 bg-smoke p-6">
          <h2 className="text-xl font-semibold text-stone-100">Order Summary</h2>
          <div className="mt-4 space-y-2 border-b border-stone-800 pb-4 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-stone-400">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-bbq-400">{formatPrice(cartTotal)}</span>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Proceed to Checkout
          </Link>
          <Link
            to="/menu"
            className="mt-3 block text-center text-sm text-stone-400 hover:text-bbq-400"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
