import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center max-w-md px-6">
        <h1 className="text-6xl font-display text-espresso mb-4">404</h1>
        <h2 className="text-3xl font-display text-charcoal mb-4">
          Page Not Found
        </h2>
        <p className="text-charcoal/70 mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-espresso text-cream rounded-lg hover:bg-caramel transition-colors duration-300"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}