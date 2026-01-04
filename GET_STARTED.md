# 🚀 Get Started - Step by Step Guide

## ✅ What's Already Done

- ✅ Website built with Next.js 15
- ✅ Golden/Black color theme applied
- ✅ All components created
- ✅ Backend infrastructure set up
- ✅ Admin dashboard configured
- ✅ API routes created

## 📋 What You Need to Do Now

### Step 1: Set Up Sanity CMS (5 minutes)

1. **Go to [sanity.io](https://www.sanity.io)**
   - Sign up for a free account (or login if you have one)

2. **Create a New Project**
   - Click "Create new project"
   - Name it: "Dream Fitness Point"
   - Choose a dataset name: `production` (default)
   - Click "Create"

3. **Get Your Project ID**
   - After creating, you'll see your Project ID
   - It looks like: `abc123xyz`
   - Copy this ID

4. **Get API Token**
   - Go to: Project Settings → API → Tokens
   - Click "Add API token"
   - Name it: "Website Token"
   - Choose permissions: **Editor** (full read/write)
   - Click "Save"
   - **Copy the token** (you'll only see it once!)

### Step 2: Configure Environment Variables (2 minutes)

1. **Create `.env.local` file** in the project root
   - Copy the example below
   - Replace with your actual values

2. **Add your credentials:**
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_api_token_here
   ```

### Step 3: Start the Development Server (1 minute)

```bash
npm run dev
```

### Step 4: Access Admin Dashboard (1 minute)

1. **Open browser:** http://localhost:3000/admin
2. **Sign in** with your Sanity account
3. **You'll see the admin dashboard!**

### Step 5: Add Your First Content (5 minutes)

#### Add an Event:
1. Click **"Event"** in the sidebar
2. Click **"Create new"**
3. Fill in:
   - Title: "Grand Opening"
   - Date: Select today's date
   - Type: Choose "Event"
   - Description: "Welcome to Dream Fitness Point!"
   - Image: Upload an image (optional)
4. Click **"Publish"**

#### Add a Transformation:
1. Click **"Member Transformation"**
2. Click **"Create new"**
3. Fill in:
   - Member Name: "John Doe"
   - Upload Before Image
   - Upload After Image
   - Duration: "6 months"
   - Weight: "120kg → 85kg"
   - Quote: "Amazing transformation!"
   - Check **"Featured"** checkbox
4. Click **"Publish"**

### Step 6: View Your Website (1 minute)

1. **Open:** http://localhost:3000
2. **See your content** appear on the website!

## 🎯 Quick Checklist

- [ ] Created Sanity account
- [ ] Created Sanity project
- [ ] Got Project ID
- [ ] Got API Token
- [ ] Created `.env.local` file
- [ ] Added credentials to `.env.local`
- [ ] Ran `npm run dev`
- [ ] Accessed `/admin` dashboard
- [ ] Added first event
- [ ] Added first transformation
- [ ] Viewed website at `localhost:3000`

## 📝 Content Types You Can Manage

| Content Type | What It's For | Where It Appears |
|-------------|---------------|------------------|
| **Event** | Events, competitions, stories | Chronicle Hub section |
| **Member Transformation** | Before/after photos | Transformations section |
| **Product** | Supplements/products | Elixir Vault section |
| **Facility** | Gym facilities | Facilities page |
| **Class Schedule** | Class timings | Facilities page |
| **Gallery Image** | Photos | Gallery page |
| **Blog Post** | Blog articles | (Future blog page) |
| **Contact Submission** | Form submissions | Admin dashboard only |

## 🔧 Troubleshooting

### Admin Dashboard Not Loading?
- ✅ Check `.env.local` file exists
- ✅ Verify `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- ✅ Make sure you ran `npm run dev`
- ✅ Check browser console for errors

### Content Not Appearing?
- ✅ Make sure content is **Published** (not draft)
- ✅ Check API token has read permissions
- ✅ Verify dataset name is correct

### Contact Form Not Working?
- ✅ Check `SANITY_API_TOKEN` has write permissions
- ✅ Verify token is in `.env.local`
- ✅ Check browser network tab for errors

## 🎨 Customize Your Website

### Update Contact Info:
- Edit `components/sections/convergence-point.tsx`
- Edit `components/floating-elements.tsx`

### Change Colors:
- Edit `tailwind.config.ts`

### Update Membership Prices:
- Edit `components/sections/membership.tsx`

## 🚀 Deploy to Production

### When Ready:

1. **Push to GitHub**
2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repo
   - Add environment variables:
     - `NEXT_PUBLIC_SANITY_PROJECT_ID`
     - `NEXT_PUBLIC_SANITY_DATASET`
     - `SANITY_API_TOKEN`
   - Click "Deploy"

3. **Your site will be live!**

## 📞 Need Help?

- Check `ADMIN_SETUP.md` for detailed admin guide
- Check `BACKEND_GUIDE.md` for backend details
- Sanity Docs: https://www.sanity.io/docs

---

**You're all set! Start by creating your Sanity project and adding your first content.** 🎉

