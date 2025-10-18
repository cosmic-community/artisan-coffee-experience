'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center max-w-md px-6">
        <h2 className="text-3xl font-display text-espresso mb-4">
          Something went wrong
        </h2>
        <p className="text-charcoal/70 mb-6">
          We apologize for the inconvenience. Please try again.
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-espresso text-cream rounded-lg hover:bg-caramel transition-colors duration-300"
        >
          Try again
        </button>
      </div>
    </div>
  )
}