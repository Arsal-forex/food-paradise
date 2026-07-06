import { Component } from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-4 text-center">
          <h1 className="font-display text-4xl text-bbq-400">Something went wrong</h1>
          <p className="mt-4 max-w-md text-stone-400">
            An unexpected error occurred. Please refresh the page or return home.
          </p>
          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Refresh Page
            </button>
            <Link to="/" className="btn-outline">
              Go Home
            </Link>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
