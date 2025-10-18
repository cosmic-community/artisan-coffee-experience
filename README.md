# ☕ Artisan Coffee Experience

![Coffee Café Preview](https://imgix.cosmicjs.com/a70cab20-ac28-11f0-be7c-6543f3acb6d3-photo-1511920170033-f8396924c348-1760795105154.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A premium, immersive coffee café website featuring realistic 3D animations, cinematic transitions, and luxurious design. Built with Next.js 15, React Three Fiber, and Framer Motion, powered by Cosmic CMS.

## ✨ Features

- 🎨 **Cinematic Design**: Warm coffee-inspired color palette with elegant typography
- 🌊 **3D Animations**: Realistic steam effects and floating coffee beans using React Three Fiber
- 🎭 **Smooth Transitions**: Page transitions and scroll animations with Framer Motion
- 📱 **Fully Responsive**: Optimized for all devices with mobile-first design
- ☕ **Interactive Menu**: Dynamic product grid with hover effects and category filtering
- 📍 **Store Locator**: Interactive map integration with location details
- 📸 **Visual Gallery**: Lazy-loaded image showcase with ambient effects
- 👥 **Team Profiles**: Meet the baristas with specialty highlights
- 📖 **Story Timeline**: Engaging coffee journey narratives
- ⚡ **Performance Optimized**: Lazy loading, GPU acceleration, and image optimization

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68f3985a7a402e19c85f1795&clone_repository=68f39b617a402e19c85f17de)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build a realistic, cinematic, and immersive coffee café website for a premium international brand. The site must include realistic animations of coffee steam, pouring, and floating beans using Lottie or React Three Fiber, not flat or cartoon styles. Each page (Home, About, Menu, Order, Store Locator, Gallery, Contact, and Admin Dashboard) must include smooth Framer Motion transitions, parallax scroll effects, and subtle interactive realism. The design should feel luxurious, aromatic, and international, with warm espresso and latte tones, elegant typography, and cinematic light gradients. Optimize all assets for Next.js + Vercel deployment with high performance and realistic visual depth."

### Code Generation Prompt

> "Based on the content model I created for the premium coffee café website, now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Framework**: Next.js 15 (App Router)
- **CMS**: Cosmic
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, React Three Fiber
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Fonts**: Playfair Display, Inter
- **Image Optimization**: Imgix
- **TypeScript**: Full type safety

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account and bucket

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd coffee-cafe
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

4. **Run the development server**
   ```bash
   bun run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Menu Items with Category Filtering

```typescript
import { cosmic } from '@/lib/cosmic'

export async function getMenuItems(category?: string) {
  try {
    const query: Record<string, any> = { type: 'menu-items' }
    
    if (category) {
      query['metadata.category.key'] = category
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as MenuItem[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Fetching Store Locations

```typescript
export async function getStoreLocations() {
  try {
    const response = await cosmic.objects
      .find({ type: 'store-locations' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as StoreLocation[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Fetching Gallery Items by Category

```typescript
export async function getGalleryItems(category?: string) {
  try {
    const query: Record<string, any> = { type: 'gallery-items' }
    
    if (category) {
      query['metadata.category.key'] = category
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as GalleryItem[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

## 🌐 Cosmic CMS Integration

This application uses Cosmic as a headless CMS with the following content types:

- **Pages**: Hero sections with animations (steam, floating beans)
- **Menu Items**: Coffee products with pricing, categories, and images
- **Store Locations**: Physical store information with coordinates
- **Gallery Items**: Photography showcase with categories
- **Team Members**: Barista profiles with specialties
- **Stories**: Brand narratives and coffee journey content

All content is managed through the Cosmic dashboard and delivered via the Cosmic SDK.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables

Make sure to set these in your deployment platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## 📖 Project Structure

```
coffee-cafe/
├── app/
│   ├── page.tsx                 # Home page
│   ├── menu/                    # Menu page
│   ├── about/                   # About page
│   ├── locations/               # Store locator
│   ├── gallery/                 # Photo gallery
│   ├── team/                    # Team profiles
│   ├── stories/                 # Brand stories
│   └── layout.tsx               # Root layout
├── components/
│   ├── FloatingBeans.tsx        # 3D coffee beans
│   ├── SteamEffect.tsx          # Steam animation
│   ├── MenuCard.tsx             # Menu item display
│   ├── StoreCard.tsx            # Location card
│   └── ...
├── lib/
│   └── cosmic.ts                # Cosmic SDK setup
├── types.ts                     # TypeScript definitions
└── public/
    └── dashboard-console-capture.js
```

## 🎨 Color Palette

- **Espresso Brown**: #4B2E05
- **Latte Cream**: #F8EBD0
- **Caramel Gold**: #C6975D
- **Charcoal Gray**: #2E2B28
- **Soft White**: #FFF9F4

## 📝 License

MIT License - feel free to use this project for your own coffee café website!

---

Built with ☕ using [Cosmic](https://www.cosmicjs.com)
<!-- README_END -->