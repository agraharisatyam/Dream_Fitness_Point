# Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies (Already Done)
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 3. Build for Production
```bash
npm run build
npm start
```

## 📝 Environment Setup (Optional)

Create `.env.local` for:
- Google Maps API key
- Sanity CMS credentials
- Contact information

See `.env.example` for template.

## 🎯 Key Features Ready to Use

✅ All sections implemented
✅ Responsive design
✅ Dark/Light mode
✅ Smooth scrolling
✅ AI Chatbot
✅ WhatsApp integration
✅ Contact forms
✅ 3D graphics
✅ Animations

## 🔧 Quick Customizations

### Change Colors
Edit `tailwind.config.ts` → `theme.extend.colors`

### Update Contact Info
Edit `components/sections/convergence-point.tsx`
Edit `components/floating-elements.tsx`

### Add Google Maps
1. Get API key from Google Cloud Console
2. Add to `.env.local`
3. Update `components/map.tsx` with your implementation

### Update Content
- Membership prices: `components/sections/membership.tsx`
- Events: `components/sections/chronicle.tsx`
- Products: `components/sections/elixir-vault.tsx`

## 🌐 Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

The site is production-ready! 🎉
