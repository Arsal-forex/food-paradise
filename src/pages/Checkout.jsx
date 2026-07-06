import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { ORDER_TYPES, PAYMENT_METHODS } from '../constants/restaurant'
import { createOrder } from '../firebase/orderService'
import { formatPrice } from '../firebase/menuService'
import { usePageTitle } from '../hooks/usePageTitle'
import FormField, { inputClass } from '../components/FormField'

const initialForm = {
  customerName: '',
  phone: '',
  address: '',
  orderType: 'delivery',
  paymentMethod: 'cod',
}

function validate(form) {
  const errors = {}
  if (!form.customerName.trim()) errors.customerName = 'Name is required'
  if (!form.phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^[\d\s+\-()]{7,15}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid phone number'
  }
  if (form.orderType === 'delivery' && !form.address.trim()) {
    errors.address = 'Delivery address is required'
  }
  return errors
}

export default function Checkout() {
  const navigate = useNavigate()
  const { items, cartTotal, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  usePageTitle('Checkout', 'Complete your BBQ order with delivery or pickup.')

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      const orderId = await createOrder({
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        address: form.orderType === 'delivery' ? form.address.trim() : '',
        orderType: form.orderType,
        paymentMethod: form.paymentMethod,
        items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total: cartTotal,
      })

      clearCart()
      navigate('/order-success', { state: { orderId, customerName: form.customerName.trim() } })
    } catch (err) {
      console.error(err)
      setSubmitError('Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="section-container py-12">
      <h1 className="section-title">Checkout</h1>
      <p className="mt-2 text-stone-400">Complete your order details below</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-2">
          <FormField label="Customer Name" id="customerName" error={errors.customerName} required>
            <input
              id="customerName"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your full name"
            />
          </FormField>

          <FormField label="Phone Number" id="phone" error={errors.phone} required>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
              placeholder="03XX XXXXXXX"
            />
          </FormField>

          <FormField label="Order Type" id="orderType">
            <div className="flex gap-4">
              {ORDER_TYPES.map((type) => (
                <label
                  key={type.id}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-sm font-medium transition ${
                    form.orderType === type.id
                      ? 'border-bbq-500 bg-bbq-600/20 text-bbq-400'
                      : 'border-stone-700 text-stone-400 hover:border-stone-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="orderType"
                    value={type.id}
                    checked={form.orderType === type.id}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  {type.label}
                </label>
              ))}
            </div>
          </FormField>

          {form.orderType === 'delivery' && (
            <FormField label="Delivery Address" id="address" error={errors.address} required>
              <textarea
                id="address"
                name="address"
                rows={3}
                value={form.address}
                onChange={handleChange}
                className={inputClass}
                placeholder="House no, street, area, city"
              />
            </FormField>
          )}

          <FormField label="Payment Method" id="paymentMethod">
            <div className="space-y-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition ${
                    form.paymentMethod === method.id
                      ? 'border-bbq-500 bg-bbq-600/20'
                      : 'border-stone-700 hover:border-stone-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={form.paymentMethod === method.id}
                    onChange={handleChange}
                    className="accent-bbq-500"
                  />
                  <span className="text-sm text-stone-200">{method.label}</span>
                </label>
              ))}
            </div>
          </FormField>

          {submitError && (
            <p className="rounded-lg border border-red-800 bg-red-900/20 px-4 py-3 text-sm text-red-300">
              {submitError}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>

        <div className="h-fit rounded-xl border border-stone-800 bg-smoke p-6">
          <h2 className="text-xl font-semibold text-stone-100">Your Order</h2>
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
          <Link to="/cart" className="mt-4 block text-center text-sm text-stone-400 hover:text-bbq-400">
            ← Back to cart
          </Link>
        </div>
      </div>
    </div>
  )
}
