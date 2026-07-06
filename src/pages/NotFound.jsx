import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found', 'The page you are looking for does not exist.')

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-8xl text-bbq-600">404</p>
      <h1 className="mt-4 font-display text-4xl text-stone-100">Page Not Found</h1>
      <p className="mt-4 max-w-md text-stone-400">
        Sorry, we couldn&apos;t find that page. It may have been moved or doesn&apos;t exist.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  )
}
