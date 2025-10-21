# Getting Started with Fitz

This guide will walk you through setting up the Fitz development environment from scratch.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.17 or later ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/))
- **Code Editor** - VS Code recommended ([Download](https://code.visualstudio.com/))
- **Python** 3.9+ (optional, if using FastAPI backend) ([Download](https://www.python.org/))

## Step 1: Initialize Next.js Project

```bash
# Navigate to your project directory
cd /home/user/Fitz

# Create Next.js app with TypeScript and Tailwind
npx create-next-app@latest . --typescript --tailwind --app --use-npm

# Answer the prompts:
# ✔ Would you like to use ESLint? … Yes
# ✔ Would you like to use `src/` directory? … Yes
# ✔ Would you like to use App Router? … Yes
# ✔ Would you like to customize the default import alias? … No
```

## Step 2: Install Core Dependencies

```bash
# State management
npm install zustand

# Supabase client
npm install @supabase/supabase-js

# PWA support
npm install next-pwa
npm install --save-dev workbox-webpack-plugin

# Offline database
npm install dexie dexie-react-hooks

# HTTP client & data fetching
npm install axios swr

# UI components and utilities
npm install lucide-react class-variance-authority clsx tailwind-merge

# Date utilities
npm install date-fns

# Form handling
npm install react-hook-form zod @hookform/resolvers

# Image handling
npm install react-dropzone
```

## Step 3: Install shadcn/ui

```bash
# Initialize shadcn/ui
npx shadcn-ui@latest init

# Install commonly needed components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add select
npx shadcn-ui@latest add label
```

## Step 4: Set Up Supabase

### Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up / Log in
3. Click "New Project"
4. Fill in:
   - Project name: `fitz`
   - Database password: (generate strong password)
   - Region: Choose closest to your users
5. Click "Create new project"

### Get API Keys

1. In your Supabase project, go to Settings > API
2. Copy the following:
   - Project URL (NEXT_PUBLIC_SUPABASE_URL)
   - anon/public key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

### Create Database Tables

1. In Supabase dashboard, go to SQL Editor
2. Run the following SQL:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (handled by Supabase Auth, but add custom fields)
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  name VARCHAR(255),
  avatar_url TEXT,
  body_measurements JSONB,
  preferences JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Items (Clothing)
CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  category VARCHAR(50) NOT NULL,
  subcategory VARCHAR(50),
  name VARCHAR(255),
  color VARCHAR(50),
  colors JSONB,
  brand VARCHAR(100),
  season VARCHAR(20),
  occasion JSONB,
  image_url TEXT NOT NULL,
  image_url_processed TEXT,
  thumbnail_url TEXT,
  metadata JSONB,
  times_worn INTEGER DEFAULT 0,
  last_worn DATE,
  purchase_date DATE,
  purchase_price DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Outfits
CREATE TABLE outfits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  mood VARCHAR(50),
  event VARCHAR(100),
  season VARCHAR(20),
  weather JSONB,
  items JSONB NOT NULL,
  ai_generated BOOLEAN DEFAULT false,
  ai_reasoning TEXT,
  image_url TEXT,
  is_favorite BOOLEAN DEFAULT false,
  times_worn INTEGER DEFAULT 0,
  last_worn DATE,
  rating INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Favorites
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  outfit_id UUID REFERENCES outfits(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, outfit_id)
);

-- Shares
CREATE TABLE shares (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  outfit_id UUID REFERENCES outfits(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  share_token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_items_user_id ON items(user_id);
CREATE INDEX idx_outfits_user_id ON outfits(user_id);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_outfit_id ON favorites(outfit_id);
CREATE INDEX idx_shares_token ON shares(share_token);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- User Profiles
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Items
CREATE POLICY "Users can view own items" ON items
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own items" ON items
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own items" ON items
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own items" ON items
  FOR DELETE USING (auth.uid() = user_id);

-- Outfits
CREATE POLICY "Users can view own outfits" ON outfits
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own outfits" ON outfits
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own outfits" ON outfits
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own outfits" ON outfits
  FOR DELETE USING (auth.uid() = user_id);

-- Favorites
CREATE POLICY "Users can view own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own favorites" ON favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites" ON favorites
  FOR DELETE USING (auth.uid() = user_id);

-- Shares (anyone with token can view)
CREATE POLICY "Anyone can view shared outfits" ON shares
  FOR SELECT USING (true);
CREATE POLICY "Users can create shares" ON shares
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own shares" ON shares
  FOR DELETE USING (auth.uid() = user_id);
```

## Step 5: Set Up Cloudinary

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. In Dashboard, note:
   - Cloud name
   - API Key
   - API Secret

## Step 6: Set Up OpenAI

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up / Log in
3. Go to API Keys section
4. Create new API key
5. Copy the key (you won't see it again!)

## Step 7: Environment Variables

Create `.env.local` file in the project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# OpenAI
OPENAI_API_KEY=sk-your-openai-key

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Create `.env.example` (for version control):

```bash
# Copy this to .env.local and fill in your values

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# OpenAI
OPENAI_API_KEY=

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 8: Configure PWA

Create `next.config.js` (or modify existing):

```javascript
/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

const nextConfig = {
  images: {
    domains: ['res.cloudinary.com', 'your-project.supabase.co'],
  },
};

module.exports = withPWA(nextConfig);
```

Create `public/manifest.json`:

```json
{
  "name": "Fitz - AI Fashion Fit Generator",
  "short_name": "Fitz",
  "description": "AI-powered outfit generator and wardrobe manager",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

## Step 9: Create Project Structure

```bash
# Create directory structure
mkdir -p src/app
mkdir -p src/components
mkdir -p src/lib
mkdir -p src/hooks
mkdir -p src/store
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/styles
mkdir -p public/icons
```

## Step 10: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Step 11: VS Code Extensions (Recommended)

Install these VS Code extensions for better DX:

- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **Prettier - Code formatter**
- **ESLint**
- **TypeScript Vue Plugin (Volar)**

## Step 12: Git Setup

```bash
# Create .gitignore (should already exist)
echo "node_modules/
.next/
.env*.local
.DS_Store
*.log
.vercel" > .gitignore

# Initial commit
git add .
git commit -m "Initial project setup with Next.js, Tailwind, and PWA config"
```

## Next Steps

1. Review [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) for detailed implementation plan
2. Start with Phase 1: Foundation (authentication, basic layout)
3. Follow the implementation phases outlined in the architecture doc

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or run on different port
npm run dev -- -p 3001
```

### Supabase connection issues
- Verify API keys are correct
- Check if project is paused (wake it up in Supabase dashboard)
- Ensure RLS policies are set up correctly

### PWA not installing
- PWA only works in production or HTTPS
- Check manifest.json is valid
- Verify service worker is registered

### Environment variables not loading
- Restart dev server after changing .env.local
- Ensure variables start with `NEXT_PUBLIC_` if used in frontend

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [PWA Best Practices](https://web.dev/progressive-web-apps/)

## Getting Help

- Check the documentation files in this repo
- Review Next.js examples
- Ask in project issues or discussions

Happy coding!
