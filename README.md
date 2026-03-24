# Rockwood Civil Solutions Website

A modern, professional website for Rockwood Civil Solutions - a specialized heavy civil construction consulting firm serving clients across Canada.

## 🚀 Quick Links

- **Project Status & Context:** See `PROJECT_STATUS.md` for current state, what's done, and what's next
- **Web3Forms Setup:** See `WEB3FORMS_SETUP.md` for contact form configuration
- **Netlify & Domain:** See `NETLIFY_SETUP.md` for deployment and domain connection

---

## About

Rockwood Civil Solutions provides expert consulting services in heavy civil construction, including:
- Cost Estimation & Analysis
- Project Scheduling & Planning
- Cost Management & Budget Control
- Claims & Dispute Resolution
- Indigenous & First Nations Partnerships
- Alternative Project Delivery (P3, Design-Build, DBFOM)
- Constructability Services

With over 40 years of experience, founder John Krasko leads a network of industry specialists delivering tailored solutions for bridges, highways, dams, and infrastructure projects coast to coast.

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library (Radix UI primitives)
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **React Hook Form + Zod** - Form handling and validation
- **React Helmet Async** - SEO and meta tag management

## Project Structure

```
src/
├── assets/          # Images and static assets
├── components/      # Reusable React components
│   ├── ui/         # shadcn/ui component library
│   ├── FadeIn.tsx  # Animation component
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Layout.tsx
│   └── PageSEO.tsx # SEO meta tags component
├── hooks/          # Custom React hooks
├── lib/            # Utility functions
├── pages/          # Page components
│   ├── Index.tsx       # Homepage
│   ├── About.tsx       # Company story
│   ├── Services.tsx    # Service offerings
│   ├── Projects.tsx    # Project portfolio
│   ├── Testimonials.tsx # Client testimonials
│   ├── FirstNations.tsx # Indigenous partnerships
│   ├── Contact.tsx     # Contact form
│   └── NotFound.tsx    # 404 page
└── App.tsx         # Root component with routing

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or use nvm)

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd rcsest-refresh-main

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode

## SEO Features

- Comprehensive meta tags on all pages
- JSON-LD structured data for rich search results
- Open Graph and Twitter Card support
- Proper canonical URLs
- Sitemap-ready structure
- Mobile-responsive design

## Deployment

The site is built as a static SPA and can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

## License

© 2024 Rockwood Civil Solutions. All rights reserved.

## Contact

**Rockwood Civil Solutions**
Website: [https://rcsest.ca](https://rcsest.ca)
Email: john@rcsest.ca
Phone: (416) 806-7996
