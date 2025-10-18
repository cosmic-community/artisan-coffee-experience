export default function AboutLoading() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="animate-pulse">
          <div className="h-12 bg-latte rounded-lg w-64 mx-auto mb-12"></div>
          
          <div className="max-w-3xl mx-auto mb-16 space-y-4">
            <div className="h-4 bg-latte rounded"></div>
            <div className="h-4 bg-latte rounded"></div>
            <div className="h-4 bg-latte rounded w-5/6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-warm">
                <div className="h-72 bg-latte"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-latte rounded w-3/4"></div>
                  <div className="h-4 bg-latte rounded w-1/2"></div>
                  <div className="h-4 bg-latte rounded"></div>
                  <div className="h-4 bg-latte rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}