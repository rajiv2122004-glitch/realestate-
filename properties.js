# 99Niwas - Real Estate Portal

A full-featured real estate website inspired by 99acres.com, built with **Next.js 14**, **Tailwind CSS**, and deployable on **Vercel**.

## 🏠 Features

- **Homepage** — Hero search, property categories, featured listings, testimonials, CTA
- **Search & Filter Page** — Grid/List view, filters (city, type, price, bedrooms), sort, pagination
- **Property Detail Page** — Image gallery, amenities, contact form, similar properties
- **Post Property (FREE)** — 4-step wizard with preview & publish
- **Login / Register** — Clean split-screen auth UI
- **Responsive** — Mobile-first design, works on all devices

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# From the project directory
cd realestate
npm install
vercel

# Follow prompts — it auto-detects Next.js
# Your site is live in ~60 seconds!
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! Your site is live with a `.vercel.app` URL

### Option 3: Vercel via npm
```bash
npm install
npm run build   # Verify build passes
vercel --prod   # Deploy to production
```

## 💻 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📁 Project Structure

```
realestate/
├── pages/
│   ├── index.js          # Homepage
│   ├── search/index.js   # Search & listings
│   ├── property/[id].js  # Property detail
│   ├── post/index.js     # Post property
│   └── login/index.js    # Auth page
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── PropertyCard.js
│   └── SearchBar.js
├── data/
│   └── properties.js     # Mock data
├── styles/
│   └── globals.css
└── vercel.json
```

## 🛠 Extending with a Database

To replace mock data with a real database:

1. **Supabase** (recommended for free tier):
   ```bash
   npm install @supabase/supabase-js
   ```
   Create `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   ```

2. **MongoDB Atlas**: Use `mongoose` with Next.js API routes

3. **Prisma + PostgreSQL**: Full ORM support

## 🌐 Environment Variables

Create `.env.local` for production:
```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_maps_key  # For map integration
```

## 📦 Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Hosting**: Vercel
- **Images**: Unsplash (replace with Cloudinary for production)
