// app/stories/[slug]/loading.tsx
export default function StoryDetailLoading() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="animate-pulse">
        <div className="h-[60vh] bg-latte"></div>
        
        <div className="container mx-auto max-w-4xl px-6 py-16 space-y-4">
          <div className="h-6 bg-latte rounded"></div>
          <div className="h-6 bg-latte rounded"></div>
          <div className="h-6 bg-latte rounded w-5/6"></div>
          <div className="h-6 bg-latte rounded"></div>
          <div className="h-6 bg-latte rounded w-4/5"></div>
        </div>
      </div>
    </div>
  )
}