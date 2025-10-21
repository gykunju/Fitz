# Project Structure

This document outlines the recommended file and folder organization for the Fitz app.

## Directory Structure

```
fitz/
├── public/
│   ├── icons/
│   │   ├── icon-192x192.png
│   │   ├── icon-512x512.png
│   │   └── favicon.ico
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── signup/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (main)/                   # Main app route group
│   │   │   ├── layout.tsx            # Main layout with nav
│   │   │   ├── page.tsx              # Home/Dashboard
│   │   │   │
│   │   │   ├── wardrobe/
│   │   │   │   ├── page.tsx          # Wardrobe overview
│   │   │   │   └── [itemId]/
│   │   │   │       └── page.tsx      # Item details
│   │   │   │
│   │   │   ├── outfits/
│   │   │   │   ├── page.tsx          # Outfits list
│   │   │   │   ├── generate/
│   │   │   │   │   └── page.tsx      # Generate outfit
│   │   │   │   └── [outfitId]/
│   │   │   │       └── page.tsx      # Outfit details
│   │   │   │
│   │   │   ├── favorites/
│   │   │   │   └── page.tsx          # Favorites list
│   │   │   │
│   │   │   └── profile/
│   │   │       ├── page.tsx          # User profile
│   │   │       └── settings/
│   │   │           └── page.tsx      # Settings
│   │   │
│   │   ├── share/
│   │   │   └── [token]/
│   │   │       └── page.tsx          # Public outfit view
│   │   │
│   │   ├── api/                      # API routes
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   └── route.ts
│   │   │   │   └── signup/
│   │   │   │       └── route.ts
│   │   │   │
│   │   │   ├── items/
│   │   │   │   ├── route.ts          # GET, POST
│   │   │   │   └── [itemId]/
│   │   │   │       └── route.ts      # GET, PUT, DELETE
│   │   │   │
│   │   │   ├── outfits/
│   │   │   │   ├── route.ts          # GET, POST
│   │   │   │   ├── generate/
│   │   │   │   │   └── route.ts      # POST - AI generation
│   │   │   │   └── [outfitId]/
│   │   │   │       └── route.ts      # GET, PUT, DELETE
│   │   │   │
│   │   │   ├── favorites/
│   │   │   │   └── route.ts          # GET, POST, DELETE
│   │   │   │
│   │   │   ├── share/
│   │   │   │   ├── route.ts          # POST - create share
│   │   │   │   └── [token]/
│   │   │   │       └── route.ts      # GET - view shared
│   │   │   │
│   │   │   ├── upload/
│   │   │   │   └── route.ts          # POST - Cloudinary upload
│   │   │   │
│   │   │   └── user/
│   │   │       ├── profile/
│   │   │       │   └── route.ts      # GET, PUT
│   │   │       └── avatar/
│   │   │           └── route.ts      # POST
│   │   │
│   │   ├── layout.tsx                # Root layout
│   │   ├── globals.css               # Global styles
│   │   └── not-found.tsx             # 404 page
│   │
│   ├── components/                   # React components
│   │   ├── ui/                       # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── AuthGuard.tsx
│   │   │
│   │   ├── wardrobe/
│   │   │   ├── ItemCard.tsx
│   │   │   ├── ItemGrid.tsx
│   │   │   ├── ItemUpload.tsx
│   │   │   ├── ItemFilters.tsx
│   │   │   └── ItemDetail.tsx
│   │   │
│   │   ├── outfits/
│   │   │   ├── OutfitCard.tsx
│   │   │   ├── OutfitViewer.tsx
│   │   │   ├── OutfitGenerator.tsx
│   │   │   ├── MoodSelector.tsx
│   │   │   └── EventSelector.tsx
│   │   │
│   │   ├── avatar/
│   │   │   ├── AvatarUpload.tsx
│   │   │   ├── AvatarViewer.tsx
│   │   │   └── OutfitLayering.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── ShareDialog.tsx
│   │   │   └── ShareView.tsx
│   │   │
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Navigation.tsx
│   │       ├── Footer.tsx
│   │       └── InstallPrompt.tsx
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useItems.ts
│   │   ├── useOutfits.ts
│   │   ├── useFavorites.ts
│   │   ├── useUpload.ts
│   │   ├── useOffline.ts
│   │   └── usePWA.ts
│   │
│   ├── lib/                          # Libraries and configurations
│   │   ├── supabase/
│   │   │   ├── client.ts             # Browser client
│   │   │   ├── server.ts             # Server client
│   │   │   └── types.ts              # Database types
│   │   │
│   │   ├── openai/
│   │   │   ├── client.ts
│   │   │   └── prompts.ts            # AI prompts
│   │   │
│   │   ├── cloudinary/
│   │   │   └── client.ts
│   │   │
│   │   └── db/
│   │       └── indexedDB.ts          # Offline storage
│   │
│   ├── store/                        # State management
│   │   ├── authStore.ts              # Auth state (Zustand)
│   │   ├── wardrobeStore.ts          # Wardrobe state
│   │   ├── outfitStore.ts            # Outfits state
│   │   └── uiStore.ts                # UI state (modals, etc)
│   │
│   ├── types/                        # TypeScript types
│   │   ├── index.ts
│   │   ├── item.ts
│   │   ├── outfit.ts
│   │   ├── user.ts
│   │   └── api.ts
│   │
│   ├── utils/                        # Utility functions
│   │   ├── cn.ts                     # Class name merger
│   │   ├── validation.ts             # Form validation
│   │   ├── imageProcessing.ts        # Image utilities
│   │   ├── colorAnalysis.ts          # Color theory
│   │   └── formatters.ts             # Date, currency, etc
│   │
│   └── styles/
│       └── globals.css               # Global CSS
│
├── .env.local                        # Environment variables (gitignored)
├── .env.example                      # Example env vars
├── .gitignore
├── next.config.js                    # Next.js config
├── tailwind.config.js                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── package.json
├── package-lock.json
├── README.md
├── TECHNICAL_ARCHITECTURE.md
├── GETTING_STARTED.md
└── PROJECT_STRUCTURE.md
```

## Key Files Explained

### `/src/app/layout.tsx`
Root layout wrapping the entire app. Contains:
- Metadata (title, description)
- Font imports
- PWA manifest link
- Global providers (auth, theme)

### `/src/app/(main)/layout.tsx`
Layout for authenticated pages:
- Navigation bar
- Sidebar
- Footer
- Protected route wrapper

### `/src/lib/supabase/client.ts`
Supabase client for browser-side operations:
```typescript
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### `/src/lib/openai/client.ts`
OpenAI client configuration:
```typescript
import OpenAI from 'openai'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})
```

### `/src/store/wardrobeStore.ts`
Zustand store for wardrobe state:
```typescript
import { create } from 'zustand'
import { Item } from '@/types/item'

interface WardrobeStore {
  items: Item[]
  addItem: (item: Item) => void
  removeItem: (id: string) => void
  updateItem: (id: string, updates: Partial<Item>) => void
}

export const useWardrobeStore = create<WardrobeStore>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id)
  })),
  updateItem: (id, updates) => set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? { ...item, ...updates } : item
    ),
  })),
}))
```

## Component Patterns

### Page Component Example
```typescript
// src/app/(main)/wardrobe/page.tsx
import { ItemGrid } from '@/components/wardrobe/ItemGrid'
import { ItemFilters } from '@/components/wardrobe/ItemFilters'
import { ItemUpload } from '@/components/wardrobe/ItemUpload'

export default function WardrobePage() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Wardrobe</h1>
        <ItemUpload />
      </div>
      <ItemFilters />
      <ItemGrid />
    </div>
  )
}
```

### Component Example
```typescript
// src/components/wardrobe/ItemCard.tsx
import { Item } from '@/types/item'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface ItemCardProps {
  item: Item
  onClick?: () => void
}

export function ItemCard({ item, onClick }: ItemCardProps) {
  return (
    <Card onClick={onClick} className="cursor-pointer hover:shadow-lg">
      <CardContent className="p-4">
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full h-48 object-cover rounded"
        />
        <h3 className="mt-2 font-semibold">{item.name}</h3>
        <Badge>{item.category}</Badge>
      </CardContent>
    </Card>
  )
}
```

### API Route Example
```typescript
// src/app/api/items/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  const supabase = createRouteHandlerClient({ cookies })

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: items, error } = await supabase
    .from('items')
    .select('*')
    .eq('user_id', user.id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ items })
}

export async function POST(request: NextRequest) {
  const supabase = createRouteHandlerClient({ cookies })

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()

  const { data: item, error } = await supabase
    .from('items')
    .insert([{ ...body, user_id: user.id }])
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ item }, { status: 201 })
}
```

## Naming Conventions

### Files
- **Components**: PascalCase (e.g., `ItemCard.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useAuth.ts`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Types**: camelCase (e.g., `item.ts`)
- **API Routes**: kebab-case for folders, `route.ts` for files

### Code
- **React Components**: PascalCase (e.g., `function ItemCard()`)
- **Functions**: camelCase (e.g., `function fetchItems()`)
- **Variables**: camelCase (e.g., `const userProfile`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `const MAX_FILE_SIZE`)
- **Types/Interfaces**: PascalCase (e.g., `interface Item`)

## Import Order

Follow this import order (enforced by ESLint):
1. React imports
2. Third-party libraries
3. Internal components
4. Internal utilities/hooks
5. Types
6. Styles

Example:
```typescript
import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { formatDate } from '@/utils/formatters'
import type { Item } from '@/types/item'
import './styles.css'
```

## Environment-Specific Files

### Development
- `.env.local` - Local development variables
- `.env.development` - Development-specific (optional)

### Production
- `.env.production` - Production variables (set in hosting platform)

### Example
- `.env.example` - Template for required variables (committed to git)

## Testing Structure (Future)

```
src/
├── __tests__/
│   ├── components/
│   │   ├── wardrobe/
│   │   │   └── ItemCard.test.tsx
│   │   └── ...
│   ├── hooks/
│   │   └── useAuth.test.ts
│   └── utils/
│       └── validation.test.ts
└── ...
```

## Build Output

```
.next/                  # Next.js build output (gitignored)
├── static/
├── server/
└── cache/

public/                 # Static assets
└── sw.js              # Service worker (generated)
```

## Best Practices

1. **Colocation**: Keep related files close (e.g., component + styles + tests)
2. **Index Files**: Use index files to simplify imports
3. **Absolute Imports**: Use `@/` alias instead of relative paths
4. **Type Safety**: Define types for all props, API responses
5. **Error Boundaries**: Wrap components with error boundaries
6. **Lazy Loading**: Use dynamic imports for large components
7. **Code Splitting**: Separate routes into different bundles

## Next Steps

1. Create the directory structure
2. Set up base files (layout, globals.css)
3. Implement authentication flow
4. Build wardrobe management
5. Add outfit generation
6. Implement social features

This structure provides a solid foundation that scales as the app grows!
