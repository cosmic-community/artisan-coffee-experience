// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
}

// Page type
export interface Page extends CosmicObject {
  type: 'pages'
  metadata: {
    page_title: string
    hero_headline?: string
    hero_subheadline?: string
    hero_background?: {
      url: string
      imgix_url: string
    }
    enable_steam?: boolean
    enable_beans?: boolean
    content?: string
    seo_title?: string
    seo_description?: string
  }
}

// Menu Item type
export interface MenuItem extends CosmicObject {
  type: 'menu-items'
  metadata: {
    item_name: string
    description: string
    category: {
      key: string
      value: string
    }
    base_price: number
    temperature: 'Hot' | 'Iced' | 'Both'
    product_image?: {
      url: string
      imgix_url: string
    }
    available_sizes?: string[]
    milk_options?: string[]
    featured?: boolean
    caffeine_level?: {
      key: string
      value: string
    }
  }
}

// Store Location type
export interface StoreLocation extends CosmicObject {
  type: 'store-locations'
  metadata: {
    store_name: string
    address: string
    city: string
    country: string
    latitude?: string
    longitude?: string
    phone?: string
    hours?: string
    store_image?: {
      url: string
      imgix_url: string
    }
    amenities?: string[]
    featured?: boolean
  }
}

// Gallery Item type
export interface GalleryItem extends CosmicObject {
  type: 'gallery-items'
  metadata: {
    title: string
    description?: string
    image: {
      url: string
      imgix_url: string
    }
    category?: {
      key: string
      value: string
    }
    photographer?: string
  }
}

// Team Member type
export interface TeamMember extends CosmicObject {
  type: 'team-members'
  metadata: {
    full_name: string
    role: string
    bio?: string
    portrait?: {
      url: string
      imgix_url: string
    }
    specialty?: string
    years_experience?: number
  }
}

// Story type
export interface Story extends CosmicObject {
  type: 'stories'
  metadata: {
    story_title: string
    subtitle?: string
    content: string
    featured_image?: {
      url: string
      imgix_url: string
    }
    story_type?: {
      key: string
      value: string
    }
    publication_date?: string
  }
}

// Type literals for select dropdowns
export type MenuCategory = 'espresso' | 'cold_brew' | 'specialty' | 'seasonal'
export type CaffeineLevel = 'low' | 'medium' | 'high'
export type StoryType = 'origin' | 'craft' | 'community' | 'sustainability'
export type GalleryCategory = 'craft' | 'ambiance' | 'community' | 'origin'

// API response type
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit?: number
  skip?: number
}