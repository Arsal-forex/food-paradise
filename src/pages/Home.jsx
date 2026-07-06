import { Link } from 'react-router-dom'
import { RESTAURANT } from '../constants/restaurant'
import { useFeaturedItems } from '../hooks/useMenuItems'
import { usePageTitle } from '../hooks/usePageTitle'
import MenuItemCard from '../components/MenuItemCard'
import LoadingSpinner from '../components/LoadingSpinner'

const HIGHLIGHTS = [
  { title: 'Charcoal Grilled', text: 'Every dish smoked over real charcoal for authentic BBQ flavor.' },
  { title: 'Fresh Daily', text: 'We prep marinades and sides fresh every morning.' },
  { title: 'Fast Delivery', text: 'Hot food delivered to your door across the city.' },
]

export default function Home() {
  const { items: featuredItems, source, loading } = useFeaturedItems()
  usePageTitle('Home', `${RESTAURANT.tagline} Order BBQ online for delivery or pickup.`)

  return (
    <div>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-smoke">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529193591184-b1d58069dd66?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="section-container relative z-10 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-bbq-400">
            Premium BBQ Restaurant
          </p>
          <h1 className="mt-2 font-display text-6xl text-white sm:text-7xl md:text-8xl">
            {RESTAURANT.name}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-300">
            {RESTAURANT.tagline}
          </p>
          <Link to="/menu" className="btn-primary mt-8 text-lg">
            Order Now
          </Link>
        </div>
      </section>

      <section className="section-container py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Welcome to {RESTAURANT.name}</h2>
            <p className="mt-4 text-stone-400 leading-relaxed">
              From sizzling seekh kababs to slow-smoked ribs, we bring you the finest BBQ
              experience in town. Our chefs use traditional charcoal grilling techniques
              passed down through generations — bold flavors, generous portions, and
              food made with love.
            </p>
            <p className="mt-4 text-stone-400 leading-relaxed">
              Whether you&apos;re dining in, picking up, or ordering delivery — every bite
              is crafted to perfection. Browse our menu and taste the smoke.
            </p>
            <Link to="/menu" className="btn-outline mt-6">
              View Full Menu
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-stone-800 bg-smoke p-5"
              >
                <h3 className="font-semibold text-bbq-400">{item.title}</h3>
                <p className="mt-1 text-sm text-stone-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-smoke py-20">
        <div className="section-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Featured Dishes</h2>
              <p className="mt-2 text-stone-400">Our most popular BBQ picks</p>
            </div>
            <Link to="/menu" className="text-sm font-semibold text-bbq-400 hover:underline">
              See all items →
            </Link>
          </div>

          {source === 'sample' && !loading && (
            <p className="mt-4 rounded-lg border border-bbq-800 bg-bbq-900/30 px-4 py-2 text-sm text-bbq-200">
              Showing demo menu. Add items to Firebase Firestore to use your own menu.
            </p>
          )}

          {loading ? (
            <LoadingSpinner label="Loading featured dishes..." />
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} showDescription />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-container py-20 text-center">
        <h2 className="section-title">Ready to Order?</h2>
        <p className="mx-auto mt-4 max-w-lg text-stone-400">
          Pick your favorites, add to cart, and we&apos;ll have your BBQ ready for delivery or pickup.
        </p>
        <Link to="/menu" className="btn-primary mt-8">
          Order Now
        </Link>
      </section>
    </div>
  )
}
