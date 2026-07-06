import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLayout({ children, activeTab, onTabChange }) {
  const { logout, user } = useAuth()

  const tabs = [
    { id: 'orders', label: 'Orders' },
    { id: 'menu', label: 'Menu Items' },
  ]

  return (
    <div className="min-h-screen bg-charcoal">
      <header className="border-b border-stone-800 bg-smoke">
        <div className="section-container flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <h1 className="font-display text-2xl text-bbq-400">Admin Panel</h1>
            <p className="text-sm text-stone-500">{user?.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-stone-400 hover:text-bbq-400">
              View Website
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-red-700 hover:text-red-400"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="section-container flex gap-1 border-t border-stone-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'border-b-2 border-bbq-500 text-bbq-400'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="section-container py-8">{children}</main>
    </div>
  )
}
