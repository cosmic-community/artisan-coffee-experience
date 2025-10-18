import { MenuItem } from '@/types'
import MenuCard from './MenuCard'

interface FeaturedMenuProps {
  items: MenuItem[]
}

export default function FeaturedMenu({ items }: FeaturedMenuProps) {
  if (!items || items.length === 0) {
    return null
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  )
}