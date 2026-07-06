import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import FormField, { inputClass } from '../../components/FormField'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminLogin() {
  const { user, login } = useAuth()
  usePageTitle('Admin Login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
    } catch (err) {
      setError('Invalid email or password. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
      <div className="w-full max-w-md rounded-xl border border-stone-800 bg-smoke p-8">
        <div className="text-center">
          <h1 className="font-display text-3xl text-bbq-400">Admin Login</h1>
          <p className="mt-2 text-sm text-stone-400">Manage orders and menu items</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <FormField label="Email" id="email" required>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="admin@foodparadise.com"
              required
            />
          </FormField>

          <FormField label="Password" id="password" required>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              placeholder="••••••••"
              required
            />
          </FormField>

          {error && (
            <p className="rounded-lg border border-red-800 bg-red-900/20 px-4 py-2 text-sm text-red-300">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
