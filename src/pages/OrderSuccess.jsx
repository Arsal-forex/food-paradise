import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function OrderSuccess() {
  const location = useLocation()
  const { orderId, customerName } = location.state || {}

  usePageTitle('Order Confirmed', 'Your order has been placed successfully.')

  if (!orderId) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="section-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600/20 text-3xl text-green-400">
        ✓
      </div>
      <h1 className="section-title mt-6">Order Placed!</h1>
      <p className="mt-4 max-w-md text-stone-400">
        Thank you{customerName ? `, ${customerName}` : ''}! Your order has been received and is being prepared.
      </p>
      <p className="mt-2 text-sm text-stone-500">
        Order ID: <span className="font-mono text-bbq-400">{orderId}</span>
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/menu" className="btn-primary">
          Order More
        </Link>
        <Link to="/" className="btn-outline">
          Back to Home
        </Link>
      </div>
    </div>
  )
}
