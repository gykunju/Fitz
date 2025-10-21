# Fitz - AI Fashion Fit Generator PWA

## 🎉 100% FREE to Run!

A beautiful, modern Progressive Web App built with React + Vite that helps users create perfect outfits using AI - **completely FREE** with no paid services!

![Tech Stack](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)
![PWA](https://img.shields.io/badge/PWA-Ready-green)
![Cost](https://img.shields.io/badge/Cost-FREE-brightgreen)

## 💰 Monthly Cost: $0

- ✅ **Google Gemini AI** - FREE (1M tokens/month)
- ✅ **Supabase Database** - FREE (500MB + 1GB storage)
- ✅ **Vercel Hosting** - FREE (100GB bandwidth)
- ✅ **Stripe Payments** - FREE (only pay when you earn)

**No credit card required. Run this app completely free!**

## Features

### Core Functionality
- 🎨 **Digital Wardrobe** - Upload and organize your clothing items
- ✨ **AI Outfit Generation** - Get personalized outfit suggestions powered by Google Gemini (FREE!)
- ❤️ **Favorites System** - Save your best outfit combinations
- 📱 **PWA Support** - Install on any device, works offline
- 💳 **Stripe Integration** - Premium subscription tiers
- 🔐 **Secure Authentication** - Supabase auth with row-level security
- 🖼️ **Image Storage** - Supabase Storage (FREE 1GB included)

### Technical Highlights
- **React 18** with modern hooks and patterns
- **Vite** for lightning-fast development
- **Tailwind CSS** with custom design system
- **Framer Motion** for smooth animations
- **Zustand** for state management
- **React Router v6** for navigation
- **PWA** with offline support and caching

## Project Structure

```
client/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   └── layout/        # Layout components (Sidebar, Nav)
│   ├── pages/             # Page components
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── WardrobePage.jsx
│   │   ├── OutfitsPage.jsx
│   │   ├── GeneratePage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── PricingPage.jsx
│   ├── lib/               # Third-party integrations
│   │   ├── supabase.js   # Supabase client & helpers
│   │   ├── stripe.js     # Stripe integration
│   │   ├── storage.js    # Supabase Storage (FREE)
│   │   └── gemini.js     # Google Gemini AI (FREE)
│   ├── store/             # Zustand state management
│   │   ├── authStore.js
│   │   ├── wardrobeStore.js
│   │   └── outfitsStore.js
│   ├── utils/             # Helper functions
│   └── App.jsx            # Main app with routing
├── .env.example           # Environment variables template
├── vite.config.js         # Vite + PWA configuration
├── tailwind.config.js     # Tailwind theme
└── package.json

## Quick Start

> 📖 **For detailed step-by-step instructions, see [FREE_SETUP_GUIDE.md](./FREE_SETUP_GUIDE.md)**

### Prerequisites (All FREE!)
- Node.js 18+
- npm or yarn
- FREE Supabase account (database + storage)
- FREE Google Gemini API key
- FREE Stripe account (optional - for payments)

### Installation

1. **Install dependencies**
   ```bash
   cd client
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in your FREE API keys:
   ```env
   # Get from https://supabase.com (FREE)
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Get from https://aistudio.google.com/app/apikey (FREE)
   VITE_GEMINI_API_KEY=your_free_gemini_key

   # Get from https://stripe.com (FREE - optional)
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key

   VITE_APP_URL=http://localhost:3000
   ```

3. **Set up Supabase database**

   Follow instructions in [FREE_SETUP_GUIDE.md](./FREE_SETUP_GUIDE.md) to:
   - Create database tables
   - Set up storage bucket
   - Configure RLS policies

4. **Start development server**
   ```bash
   npm run dev
   ```

   App will open at http://localhost:3000 🎉

## Supabase Setup

### 1. Create Project
1. Go to https://supabase.com
2. Create new project
3. Wait for database to initialize

### 2. Get API Keys
1. Go to Settings > API
2. Copy `Project URL` and `anon public` key
3. Add to `.env.local`

### 3. Create Database Tables
Run the SQL from `SETUP_COMPLETE.md` in SQL Editor:
- Creates all tables with proper structure
- Sets up Row Level Security policies
- Adds indexes for performance

### 4. Enable Email Auth
1. Go to Authentication > Providers
2. Enable Email provider
3. Configure email templates (optional)

## Cloudinary Setup

1. Sign up at https://cloudinary.com
2. Get Cloud Name from dashboard
3. Create unsigned upload preset:
   - Go to Settings > Upload
   - Scroll to Upload Presets
   - Click "Add upload preset"
   - Set Signing Mode to "Unsigned"
   - Copy preset name
4. Add credentials to `.env.local`

## OpenAI Setup

1. Go to https://platform.openai.com
2. Create API key
3. Add to `.env.local`
4. Monitor usage in dashboard

## Stripe Setup

1. Go to https://stripe.com
2. Get publishable key from dashboard
3. Add to `.env.local`
4. Create products and prices in Stripe dashboard
5. Update price IDs in `src/lib/stripe.js`

## Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## Features Implementation Status

### ✅ Completed
- Project setup and configuration
- PWA with offline support
- Authentication (Login/Signup/Logout)
- Protected routes
- Responsive layout with sidebar navigation
- Landing page with features
- Dashboard with stats
- Pricing page with 3 tiers
- Profile page
- Supabase integration
- Stripe integration (ready)
- OpenAI integration (ready)
- Cloudinary integration (ready)
- Beautiful UI with Tailwind
- Smooth animations with Framer Motion
- Toast notifications
- State management with Zustand

### 🚧 To Be Implemented
- Image upload component
- Wardrobe item CRUD
- Outfit generation UI
- AI outfit suggestions display
- Favorites functionality
- Virtual try-on visualization
- Social sharing
- Analytics dashboard
- Mobile app optimization

## Tech Stack Details

### Frontend
- **React 18** - UI library with hooks
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### State & Data
- **Zustand** - Lightweight state management
- **Supabase** - Backend as a service (Database + Storage)
- **React Hot Toast** - Notifications

### AI & Services (All FREE!)
- **Google Gemini 1.5 Flash** - FREE AI outfit generation (1M tokens/month)
- **Supabase Storage** - FREE image storage (1GB included)
- **Stripe** - Payment processing (free, only pay when you earn)

### PWA
- **Vite PWA Plugin** - Service worker generation
- **Workbox** - Offline caching strategies

## Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Purple**: Accent color (#8b5cf6)
- **Gray Scale**: For text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- Custom button styles (btn-primary, btn-secondary, btn-outline)
- Input styles with focus states
- Card hover effects
- Glassmorphism elements
- Gradient text effects

## PWA Features

### Capabilities
- ✅ Offline browsing
- ✅ Add to home screen
- ✅ Service worker caching
- ✅ Network-first strategy for API
- ✅ Cache-first for images
- ✅ Background sync (configured)
- ✅ Push notifications (ready)

### Testing PWA
1. Build: `npm run build`
2. Preview: `npm run preview`
3. Open in browser
4. Check for install prompt
5. Install app
6. Test offline mode

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Environment Variables
Add all `.env.local` variables to your deployment platform

## Performance

### Optimizations
- Code splitting with React.lazy
- Image optimization with Cloudinary
- PWA caching strategies
- Minimal bundle size
- Tree shaking

### Targets
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s

## Security

- Row Level Security in Supabase
- Environment variables for secrets
- HTTPS required for PWA
- Secure authentication flow
- Input validation
- XSS protection

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Android Chrome 90+

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## Documentation

- **SETUP_COMPLETE.md** - Comprehensive setup guide
- **API_REFERENCE.md** - API documentation (in /docs)
- **TECHNICAL_ARCHITECTURE.md** - Architecture details (in /docs)
- **IMPLEMENTATION_ROADMAP.md** - Development plan (in /docs)

## Troubleshooting

### Dev server won't start
- Check Node version (18+)
- Delete node_modules and reinstall
- Clear npm cache

### PWA not installing
- Must be HTTPS or localhost
- Check manifest.json
- Verify service worker registration

### Supabase errors
- Verify API keys
- Check RLS policies
- Ensure tables exist

### Build fails
- Check for TypeScript errors
- Verify all imports
- Clear .vite cache

## Support

For issues or questions:
1. Check documentation in /docs
2. Review SETUP_COMPLETE.md
3. Check console for errors
4. Verify environment variables

## License

MIT

## Credits

Built with:
- React Team
- Vite Team
- Tailwind Labs
- Supabase
- OpenAI
- Cloudinary
- Stripe

---

**Ready to build amazing fashion experiences!** 🚀👗👔

Start customizing and adding your unique features to make Fitz your own!
