import { Link } from 'react-router-dom'
import { useMenuItems } from '../hooks/useMenuItems'
import { usePageTitle } from '../hooks/usePageTitle'
import MenuItemCard from '../components/MenuItemCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Menu() {
  const { items, source, loading, error } = useMenuItems()
  usePageTitle('Menu', 'Browse our BBQ menu. Add items to cart and order online.')

  return (
    <div>
      <section className="border-b border-stone-800 bg-smoke py-16">
        <div className="section-container text-center">
          <h1 className="section-title">Our BBQ Menu</h1>
          <p className="mx-auto mt-4 max-w-xl text-stone-400">
            Smoky, grilled, and packed with flavor. Add your favorites to the cart and order in minutes.
          </p>
        </div>
      </section>

      <section className="section-container py-12">
        {source === 'sample' && !loading && (
          <div className="mb-8 rounded-lg border border-bbq-800 bg-bbq-900/30 px-4 py-3 text-sm text-bbq-200">
            Demo menu is showing because Firestore has no items yet. Add menu items in Firebase Console
            (collection: <code className="text-bbq-400">menuItems</code>) or see{' '}
            <code className="text-bbq-400">firebase/SEED_MENU.md</code> for instructions.
          </div>
        )}

        {loading && <LoadingSpinner label="Loading menu..." />}

        {error && (
          <div className="rounded-lg border border-red-800 bg-red-900/20 p-4 text-red-300">
            Failed to load menu. Please check your Firebase connection.
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-stone-400">No menu items available yet.</p>
            <Link to="/" className="btn-outline mt-6">
              Back to Home
            </Link>
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <MenuItemCard key={item.id} item={item} showDescription />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
