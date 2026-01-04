# 🔧 Backend & Admin Dashboard Guide

## 📍 What's Been Set Up

### ✅ Complete Backend Infrastructure

1. **Sanity.io CMS Integration**
   - Full admin dashboard at `/admin`
   - 8 content schemas (Events, Blog, Transformations, Products, etc.)
   - Real-time content updates

2. **API Routes** (`/app/api/`)
   - `/api/events` - Fetch all events
   - `/api/transformations` - Fetch member transformations
   - `/api/products` - Fetch supplement products
   - `/api/gallery` - Fetch gallery images
   - `/api/facilities` - Fetch facilities
   - `/api/classes` - Fetch class schedules
   - `/api/contact` - Submit contact forms

3. **Sanity Client** (`/lib/sanity/client.ts`)
   - Configured for data fetching
   - Image URL builder
   - GROQ queries for all content types

4. **Admin Dashboard** (`/app/admin`)
   - Full Sanity Studio interface
   - Content management UI
   - Media library
   - Version control

## 🚀 Quick Start

### Step 1: Set Up Sanity Project

1. Go to [sanity.io](https://www.sanity.io)
2. Sign up/Login
3. Create new project: "Dream Fitness Point"
4. Copy your **Project ID** (found in project settings)

### Step 2: Configure Environment

Create `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token_here
```

**To get API Token:**
1. Go to Sanity project settings
2. API → Tokens
3. Create new token with **Editor** permissions

### Step 3: Access Admin Dashboard

```bash
npm run dev
```

Visit: **http://localhost:3000/admin**

You'll see the Sanity Studio login. Sign in with your Sanity account.

## 📋 Content Management

### Managing Events

1. Go to `/admin`
2. Click **"Event"** in sidebar
3. Click **"Create new"**
4. Fill in:
   - Title: "Summer Challenge 2025"
   - Date: Select date
   - Type: Competition/Event/Story
   - Description: Event details
   - Image: Upload image
5. Click **"Publish"**

Events automatically appear in the Chronicle Hub section!

### Managing Transformations

1. Go to **"Member Transformation"**
2. Create new
3. Upload before/after images
4. Add:
   - Member name
   - Duration (e.g., "6 months")
   - Weight change (e.g., "120kg → 85kg")
   - Quote
5. Check **"Featured"** to show on homepage
6. Publish

### Viewing Contact Submissions

1. Go to **"Contact Form Submission"**
2. See all form submissions
3. Update status:
   - **New** → **Contacted** → **Resolved**

## 🔄 Updating Components to Use Sanity

### Example: Chronicle Component (Already Updated)

The `chronicle.tsx` component now fetches from Sanity:

```typescript
const [events, setEvents] = useState<Event[]>([])

useEffect(() => {
  async function fetchEvents() {
    const data = await client.fetch(queries.events)
    setEvents(data)
  }
  fetchEvents()
}, [])
```

### To Update Other Components:

**Transformations Component:**
```typescript
import { client, queries } from '@/lib/sanity/client'

const transformations = await client.fetch(queries.transformations)
```

**Products Component:**
```typescript
const products = await client.fetch(queries.products)
```

**Gallery Component:**
```typescript
const images = await client.fetch(queries.galleryImages)
```

## 📊 Data Viewer Features

The admin dashboard provides:

- ✅ **Real-time Preview** - See changes instantly
- ✅ **Media Library** - Upload/manage images
- ✅ **Version History** - Track all changes
- ✅ **Bulk Edit** - Edit multiple items
- ✅ **Search** - Find content quickly
- ✅ **Filters** - Organize by type/date/status
- ✅ **Drafts** - Save without publishing

## 🔐 Security

- Admin dashboard requires Sanity authentication
- API endpoints are public (read-only)
- Contact submissions stored securely
- Environment variables protect sensitive data

## 🎯 Content Types Available

| Type | Location | Purpose |
|------|---------|---------|
| **Event** | `/admin/desk/event` | Events, competitions, stories |
| **Blog Post** | `/admin/desk/blogPost` | Blog articles |
| **Transformation** | `/admin/desk/transformation` | Member before/after |
| **Product** | `/admin/desk/product` | Supplements/products |
| **Facility** | `/admin/desk/facility` | Gym facilities |
| **Class Schedule** | `/admin/desk/classSchedule` | Class timings |
| **Gallery Image** | `/admin/desk/galleryImage` | Gallery photos |
| **Contact Submission** | `/admin/desk/contactSubmission` | Form submissions |

## 🚀 Production Deployment

1. **Set Environment Variables** in Vercel/hosting:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `SANITY_API_TOKEN`

2. **Deploy Next.js App**
   - Admin dashboard: `yourdomain.com/admin`
   - Public site: `yourdomain.com`

3. **Configure CORS** in Sanity:
   - Add your domain to allowed origins

## 📝 Next Steps

1. ✅ Set up Sanity project
2. ✅ Configure `.env.local`
3. ✅ Access `/admin` dashboard
4. ✅ Add your first event
5. ✅ Upload transformation images
6. ✅ Configure products
7. ⏳ Update remaining components (optional)
8. ⏳ Test contact form submissions

## 🆘 Troubleshooting

**Admin dashboard not loading?**
- Check `NEXT_PUBLIC_SANITY_PROJECT_ID` is set
- Verify Sanity project exists
- Check browser console for errors

**Data not appearing?**
- Ensure content is **Published** (not draft)
- Check API token has read permissions
- Verify dataset name matches

**Contact form not working?**
- Check `SANITY_API_TOKEN` has write permissions
- Verify API route is accessible
- Check browser network tab for errors

## 📚 Documentation

- [Sanity Docs](https://www.sanity.io/docs)
- [Next.js + Sanity](https://www.sanity.io/docs/js-client)
- [GROQ Query Language](https://www.sanity.io/docs/groq)

---

**Your backend is fully set up and ready to use!** 🎉

Access the admin dashboard at `/admin` to start managing content.

