import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-24 px-4 sm:px-8 max-w-content mx-auto">
      <span className="eyebrow">404</span>
      <h1>This page doesn't exist.</h1>
      <p>The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn bg-ink text-paper hover:bg-brass border-none mt-4">
        Back to home
      </Link>
    </section>
  )
}
