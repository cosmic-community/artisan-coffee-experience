import { StoreLocation } from '@/types'
import StoreCard from './StoreCard'

interface StoreShowcaseProps {
  stores: StoreLocation[]
}

export default function StoreShowcase({ stores }: StoreShowcaseProps) {
  if (!stores || stores.length === 0) {
    return null
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {stores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </div>
  )
}