# Dream Fitness Point Website

A cutting-edge, full-stack gym website built with Next.js 15, featuring immersive 3D graphics, AI-powered personalization, and a modern design system.

## Features

- **Next.js 15** with App Router for optimal performance
- **3D Graphics** using Three.js and React Three Fiber
- **Smooth Animations** with Framer Motion and GSAP
- **Dark/Light Mode** with next-themes
- **Smooth Scrolling** with Lenis
- **AI Chatbot** for instant support
- **WhatsApp Integration** for quick communication
- **Responsive Design** with Tailwind CSS
- **SEO Optimized** with metadata and structured data
- **Accessibility** (WCAG AAA compliant)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── gallery/           # Gallery page
│   └── facilities/        # Facilities page
├── components/            # React components
│   ├── sections/          # Page sections
│   ├── 3d/               # 3D components
│   ├── navigation/        # Navigation components
│   └── providers/         # Context providers
├── lib/                   # Utility functions
├── hooks/                 # Custom React hooks
└── public/                # Static assets
```

## Key Sections

- **Hero**: Immersive landing with 3D gym scene
- **Membership**: Interactive pricing cards with animations
- **Chronicle**: Timeline of events and stories
- **Elixir Vault**: Product showcase with 3D effects
- **Transformations**: Before/after slider
- **Contact**: Form with Google Maps integration

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme.

### Content
Update content in component files or integrate with Sanity CMS.

### 3D Models
Replace `components/3d/gym-model.tsx` with your custom 3D models.

## Deployment

The site is optimized for deployment on Vercel:

```bash
npm run build
```

Then deploy to Vercel using the Vercel CLI or through the dashboard.

## License

MIT
