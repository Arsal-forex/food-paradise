import { useEffect, useState } from 'react'
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
  ORDER_TYPES,
  PAYMENT_METHODS,
} from '../../constants/restaurant'
import { formatPrice } from '../../firebase/menuService'
import { formatOrderDate, subscribeToOrders, updateOrderStatus } from '../../firebase/orderService'
import LoadingSpinner from '../LoadingSpinner'

function getLabel(list, id) {
  return list.find((item) => item.id === id)?.label || id
}

function statusColor(status) {
  const colors = {
    pending: 'bg-yellow-900/40 text-yellow-300 border-yellow-800',
    preparing: 'bg-blue-900/40 text-blue-300 border-blue-800',
    ready: 'bg-green-900/40 text-green-300 border-green-800',
    delivered: 'bg-stone-800 text-stone-400 border-stone-700',
  }
  return colors[status] || colors.pending
}

export default function OrdersPanel() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    const unsubscribe = subscribeToOrders(
      (data) => {
        setOrders(data)
        setLoading(false)
      },
      (err) => {
        console.error(err)
        setError('Failed to load orders.')
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId)
    try {
      await updateOrderStatus(orderId, newStatus)
    } catch (err) {
      console.error(err)
      setError('Failed to update order status.')
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading) return <LoadingSpinner label="Loading orders..." />

  if (error) {
    return (
      <p className="rounded-lg border border-red-800 bg-red-900/20 p-4 text-red-300">{error}</p>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-stone-800 bg-smoke p-12 text-center">
        <p className="text-stone-400">No orders yet. New orders will appear here in real time.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-stone-500">{orders.length} order(s) total</p>

      {orders.map((order) => (
        <article
          key={order.id}
          className="rounded-xl border border-stone-800 bg-smoke p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-stone-100">{order.customerName}</h3>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColor(order.status)}`}
                >
                  {ORDER_STATUS_LABELS[order.status] || order.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-400">
                {order.phone} · {getLabel(ORDER_TYPES, order.orderType)}
              </p>
              {order.address && (
                <p className="mt-1 text-sm text-stone-500">{order.address}</p>
              )}
              <p className="mt-1 text-xs text-stone-600">
                {formatOrderDate(order.createdAt)} · ID: {order.id.slice(0, 8)}...
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-bbq-400">{formatPrice(order.total)}</p>
              <p className="text-xs text-stone-500">
                {getLabel(PAYMENT_METHODS, order.paymentMethod)}
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-stone-800 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Items</p>
            <ul className="mt-2 space-y-1 text-sm text-stone-400">
              {order.items?.map((item) => (
                <li key={`${order.id}-${item.id}`}>
                  {item.name} × {item.quantity} — {formatPrice(item.price * item.quantity)}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-stone-500">Update status:</span>
            {ORDER_STATUS_FLOW.map((status) => (
              <button
                key={status}
                type="button"
                disabled={order.status === status || updatingId === order.id}
                onClick={() => handleStatusChange(order.id, status)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition disabled:opacity-40 ${
                  order.status === status
                    ? 'bg-bbq-600 text-white'
                    : 'border border-stone-700 text-stone-400 hover:border-bbq-500 hover:text-bbq-400'
                }`}
              >
                {ORDER_STATUS_LABELS[status]}
              </button>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
