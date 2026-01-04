# 🎛️ Admin Dashboard & Backend Setup Guide

## Overview

This project uses **Sanity.io** as a headless CMS for content management. Admins can manage all website content through a beautiful admin dashboard accessible at `/admin`.

## 🚀 Quick Setup

### 1. Create Sanity Project

1. Go to [sanity.io](https://www.sanity.io) and sign up/login
2. Create a new project
3. Copy your **Project ID** and **Dataset** name

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token_here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Access Admin Dashboard

Start the development server:

```bash
npm run dev
```

Then visit: **http://localhost:3000/admin**

## 📋 Content Types (Schemas)

The admin dashboard allows you to manage:

### 1. **Events** (`/admin/desk/event`)
- Event title, date, type (competition/event/story)
- Description and featured image
- Automatically appears in Chronicle Hub section

### 2. **Blog Posts** (`/admin/desk/blogPost`)
- Full blog posts with rich text editor
- Author, excerpt, featured image
- SEO-friendly slugs

### 3. **Member Transformations** (`/admin/desk/transformation`)
- Before/after images
- Duration, weight change, member quote
- Featured flag for homepage display

### 4. **Products** (`/admin/desk/product`)
- Supplement products with pricing
- Category, benefits, images
- Affiliate links and stock status

### 5. **Facilities** (`/admin/desk/facility`)
- Facility descriptions and features
- Images for each facility

### 6. **Class Schedules** (`/admin/desk/classSchedule`)
- Class name, time, days of week
- Instructor and capacity
- Appears in Facilities page

### 7. **Gallery Images** (`/admin/desk/galleryImage`)
- Upload and organize gallery images
- Categories and featured flag

### 8. **Contact Submissions** (`/admin/desk/contactSubmission`)
- View all contact form submissions
- Track status (new/contacted/resolved)
- Filter by inquiry type

## 🔧 API Endpoints

The backend provides REST API endpoints for fetching data:

- `GET /api/events` - Get all events
- `GET /api/transformations` - Get featured transformations
- `GET /api/products` - Get all products
- `GET /api/gallery` - Get gallery images
- `GET /api/facilities` - Get facilities list
- `GET /api/classes` - Get class schedules
- `POST /api/contact` - Submit contact form

## 📝 How to Use Admin Dashboard

### Adding a New Event

1. Go to `/admin`
2. Click **"Event"** in the sidebar
3. Click **"Create new"**
4. Fill in:
   - Title: "Summer Transformation Challenge"
   - Date: Select date
   - Type: Choose from dropdown
   - Description: Add details
   - Image: Upload image
5. Click **"Publish"**

### Managing Transformations

1. Go to **"Member Transformation"**
2. Create new transformation
3. Upload before/after images
4. Add member details (name, duration, weight, quote)
5. Check **"Featured"** to show on homepage
6. Publish

### Viewing Contact Submissions

1. Go to **"Contact Form Submission"**
2. See all form submissions
3. Update status as you respond:
   - **New** → **Contacted** → **Resolved**

## 🔐 Security

- Admin dashboard requires Sanity authentication
- API endpoints are public (read-only)
- Contact form submissions are protected
- Use environment variables for sensitive data

## 🎨 Customizing Schemas

Edit schema files in `sanity/schemas/`:

- `event.ts` - Event structure
- `blogPost.ts` - Blog post structure
- `transformation.ts` - Transformation structure
- etc.

Then restart the dev server to see changes.

## 📊 Data Viewer Features

The admin dashboard includes:

- **Real-time preview** - See changes before publishing
- **Media library** - Upload and manage images
- **Version history** - Track content changes
- **Bulk operations** - Edit multiple items
- **Search** - Find content quickly
- **Filters** - Organize by type, date, status

## 🚀 Production Deployment

1. Set environment variables in Vercel/hosting platform
2. Deploy the Next.js app
3. Admin dashboard will be available at `yourdomain.com/admin`
4. Ensure `SANITY_API_TOKEN` has write permissions

## 📞 Support

For Sanity-specific help:
- [Sanity Documentation](https://www.sanity.io/docs)
- [Sanity Community](https://slack.sanity.io)

## ✅ Next Steps

1. ✅ Set up Sanity project
2. ✅ Configure environment variables
3. ✅ Access admin dashboard
4. ✅ Add your first event
5. ✅ Upload transformation images
6. ✅ Configure products
7. ✅ Test contact form submissions

Your backend is now ready! 🎉

