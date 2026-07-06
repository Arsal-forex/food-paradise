import { Link, NavLink } from 'react-router-dom'
import { RESTAURANT } from '../constants/restaurant'
import { useCart } from '../context/CartContext'

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-bbq-400 ${
    isActive ? 'text-bbq-400' : 'text-stone-300'
  }`

export default function Header() {
  const { cartCount } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-stone-800 bg-charcoal/95 backdrop-blur">
      <div className="section-container flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-wide text-bbq-400">
          {RESTAURANT.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Menu
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <Link to="/cart" className="btn-primary relative px-4 py-2 text-sm">
          Cart
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ember text-xs font-bold">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <nav className="flex items-center justify-center gap-6 border-t border-stone-800 py-2 md:hidden">
        <NavLink to="/" end className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/menu" className={navLinkClass}>
          Menu
        </NavLink>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
      </nav>
    </header>
  )
}
