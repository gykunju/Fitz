# 🎉 100% FREE Setup Guide for Fitz

Your fashion fit generator app is now configured to use **completely FREE services**! No credit card required, no paid subscriptions needed.

## 💰 Cost: $0/month (Forever!)

All services have generous free tiers that are perfect for getting started and even running a production app with hundreds of users.

---

## 📋 What You'll Need (All FREE)

1. ✅ **Supabase Account** - Database + Storage (FREE forever)
2. ✅ **Google Gemini API Key** - AI outfit generation (FREE forever)
3. ✅ **Stripe Account** - Payment processing (FREE - only pay when you earn)

That's it! No Cloudinary, no OpenAI, no paid services!

---

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies

```bash
cd client
npm install
```

### Step 2: Set Up Supabase (Database + Storage)

#### 2.1 Create Supabase Project

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign in with GitHub (recommended)
4. Click "New Project"
5. Fill in:
   - **Name**: `fitz-fashion-app`
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: FREE (default)
6. Click "Create new project"
7. Wait 2-3 minutes for setup

#### 2.2 Get Your API Keys

1. In your Supabase project dashboard
2. Click on **Settings** (gear icon) in the left sidebar
3. Click **API**
4. Copy these two values:
   - **Project URL** → This is your `VITE_SUPABASE_URL`
   - **anon public** key → This is your `VITE_SUPABASE_ANON_KEY`

#### 2.3 Create Database Tables

1. Click **SQL Editor** in the left sidebar
2. Click **New Query**
3. Paste this SQL and click **Run**:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User Profiles
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  name VARCHAR(255),
  avatar_url TEXT,
  body_measurements JSONB,
  preferences JSONB,
  subscription_tier VARCHAR(50) DEFAULT 'free',
  subscription_status VARCHAR(50),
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

-- Indexes for performance
CREATE INDEX idx_items_user_id ON items(user_id);
CREATE INDEX idx_outfits_user_id ON outfits(user_id);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Users can view own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON user_profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for items
CREATE POLICY "Users can view own items" ON items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own items" ON items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own items" ON items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own items" ON items FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for outfits
CREATE POLICY "Users can view own outfits" ON outfits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own outfits" ON outfits FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own outfits" ON outfits FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own outfits" ON outfits FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for favorites
CREATE POLICY "Users can view own favorites" ON favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own favorites" ON favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites" ON favorites FOR DELETE USING (auth.uid() = user_id);
```

#### 2.4 Create Storage Bucket

1. Click **Storage** in the left sidebar
2. Click **New Bucket**
3. Fill in:
   - **Name**: `wardrobe-items`
   - **Public bucket**: ✅ Check this (so images can be viewed)
   - **File size limit**: 5 MB
   - **Allowed MIME types**: `image/jpeg, image/png, image/jpg, image/webp`
4. Click **Create bucket**

Perfect! Supabase is ready. ✅

---

### Step 3: Get FREE Google Gemini API Key

1. Go to https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Select **"Create API key in new project"** (or use existing)
5. Copy the API key (it looks like: `AIza...`)
6. **SAVE IT!** You'll need it in the next step

That's it! You now have FREE unlimited AI (1 million tokens/month = ~10,000+ outfit generations)! 🎉

---

### Step 4: Set Up Stripe (Optional - for Payments)

1. Go to https://stripe.com
2. Sign up for free
3. Go to **Developers** → **API Keys**
4. Copy the **Publishable key** (starts with `pk_test_...`)
5. Save it for the next step

---

### Step 5: Configure Environment Variables

1. Create `.env.local` file in the `client` folder:

```bash
cp .env.example .env.local
```

2. Open `.env.local` and fill in your keys:

```env
# Supabase (from Step 2.2)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Google Gemini (from Step 3)
VITE_GEMINI_API_KEY=AIza...your-free-gemini-key

# Stripe (from Step 4 - optional)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...

# App URL (keep as is for development)
VITE_APP_URL=http://localhost:3000
```

3. Save the file

---

### Step 6: Start Your App! 🚀

```bash
npm run dev
```

Your app will open at **http://localhost:3000**!

---

## 🎯 What You Can Do Now

### Test the App

1. **Sign Up**: Create an account (http://localhost:3000/signup)
2. **Login**: Sign in (http://localhost:3000/login)
3. **Dashboard**: View your dashboard
4. **Explore**: Navigate through pages

### Next: Build Features

The foundation is complete! Now you can build:

1. **Wardrobe Upload** - Add clothing items with images
2. **AI Outfit Generator** - Generate outfits with Gemini
3. **Favorites** - Save favorite outfits
4. **Profile** - Customize user profile

---

## 📊 Free Tier Limits (Very Generous!)

| Service | Free Tier | Good For |
|---------|-----------|----------|
| **Supabase Database** | 500MB storage | ~50,000 clothing items |
| **Supabase Storage** | 1GB images | ~2,000 high-quality photos |
| **Supabase Bandwidth** | 2GB/month | ~10,000 page views |
| **Gemini AI** | 1M tokens/month | ~10,000 outfit generations |
| **Vercel Hosting** | 100GB bandwidth | ~100,000 visitors |
| **Stripe** | Free forever | Only pay when you earn |

**You can serve hundreds of users completely free!** 🎉

---

## 🔧 Troubleshooting

### "Gemini API key not found"
- Make sure `.env.local` exists in the `client` folder
- Check that the variable is named exactly `VITE_GEMINI_API_KEY`
- Restart the dev server after changing `.env.local`

### "Supabase connection error"
- Verify your URL and anon key are correct
- Check if your Supabase project is active (not paused)
- Make sure you ran the SQL to create tables

### "Storage bucket not found"
- Go to Supabase → Storage
- Create bucket named `wardrobe-items`
- Make sure it's set to **Public**

### Images not uploading
- Check storage bucket is public
- Verify RLS policies are set
- Check file size is under 5MB

---

## 💡 Tips for Staying Free

1. **Monitor Usage**: Check Supabase and Gemini dashboards monthly
2. **Optimize Images**: Compress images before upload (use https://tinypng.com)
3. **Cache AI Results**: Save generated outfits to avoid re-generating
4. **Limit Free Users**: Give free users 5-10 AI generations/month

---

## 🚀 Deploying (Also FREE!)

### Deploy to Vercel

```bash
npm install -g vercel
npm run build
vercel
```

Add your environment variables in Vercel dashboard:
- Settings → Environment Variables
- Add all variables from `.env.local`

---

## 📈 When You Might Need to Pay

You'll only need paid plans when you exceed:

- **Supabase**: 500MB database + 1GB storage + 2GB bandwidth
  - Happens around: 500-1,000 active users
  - Cost: $25/month (Pro plan)

- **Gemini**: 1M tokens/month
  - Happens around: 10,000 outfit generations/month
  - Solution: Still free! Just request higher limits or cache results

- **Vercel**: 100GB bandwidth
  - Happens around: 100,000 page views/month
  - Cost: $20/month (Pro plan)

**Realistically, you can run this app FREE until you have 500+ daily active users!** 🎊

---

## ✅ You're All Set!

Your app is now running with:
- ✅ 100% FREE database (Supabase)
- ✅ 100% FREE image storage (Supabase)
- ✅ 100% FREE AI (Google Gemini)
- ✅ 100% FREE hosting (Vercel)
- ✅ 100% FREE payments (Stripe - only pay when you earn)

**Total Cost: $0/month** 🎉

Start building your features and make Fitz amazing!

Need help? Check the other documentation files or ask questions.

Happy coding! 🚀👗👔
