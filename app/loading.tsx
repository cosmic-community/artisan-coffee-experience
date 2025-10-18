export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-caramel border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-xl text-charcoal font-display">Loading...</p>
      </div>
    </div>
  )
}