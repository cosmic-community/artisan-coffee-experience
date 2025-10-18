export default function GalleryLoading() {
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="animate-pulse">
          <div className="h-12 bg-latte rounded-lg w-64 mx-auto mb-12"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-square bg-latte rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}