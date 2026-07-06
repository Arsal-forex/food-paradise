import { Link } from 'react-router-dom'
import { RESTAURANT } from '../constants/restaurant'

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-smoke">
      <div className="section-container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl text-bbq-400">{RESTAURANT.name}</h3>
          <p className="mt-2 text-sm text-stone-400">{RESTAURANT.tagline}</p>
        </div>

        <div>
          <h4 className="font-semibold text-stone-200">Contact</h4>
          <p className="mt-2 text-sm text-stone-400">{RESTAURANT.address}</p>
          <a
            href={`tel:${RESTAURANT.phone.replace(/\s/g, '')}`}
            className="mt-1 block text-sm text-bbq-400 hover:underline"
          >
            {RESTAURANT.phone}
          </a>
          <p className="mt-1 text-sm text-stone-400">{RESTAURANT.hours}</p>
        </div>

        <div>
          <h4 className="font-semibold text-stone-200">Quick Links</h4>
          <div className="mt-2 flex flex-col gap-1 text-sm">
            <Link to="/menu" className="text-stone-400 hover:text-bbq-400">
              Menu
            </Link>
            <Link to="/cart" className="text-stone-400 hover:text-bbq-400">
              Cart
            </Link>
            <Link to="/contact" className="text-stone-400 hover:text-bbq-400">
              Contact
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
      </div>
    </footer>
  )
}
