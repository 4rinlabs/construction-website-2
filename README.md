# Sab Builders — Premium Website

**Kerala's No.1 Budget Home Builder** — A production-ready, premium Next.js 15 website built for high-conversion lead generation.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local .env.local
# Edit .env.local with your actual keys

# 3. Run development server
npm run dev

# 4. Open in browser
http://localhost:3000
```

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | Framework, SSG, SSR, routing |
| **React 19** | UI components |
| **TypeScript** | Type safety |
| **Tailwind CSS 3** | Utility-first styling |
| **Framer Motion** | Page transitions, micro-animations |
| **Lucide React** | Consistent iconography |
| **React Hook Form + Zod** | Form validation |
| **Resend** | Transactional email delivery |
| **Google Maps Embed** | Office location map |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── services/           # Services page
│   ├── projects/           # Projects listing + detail
│   ├── floor-plans/        # Floor plans page
│   ├── cost-estimator/     # Interactive cost calculator
│   ├── testimonials/       # Client reviews
│   ├── blog/               # Blog listing
│   ├── contact/            # Contact + map
│   ├── consultation/       # Lead capture (3-step form)
│   ├── api/                # API routes (contact, consultation)
│   ├── globals.css         # Global styles + design tokens
│   └── layout.tsx          # Root layout with SEO
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── home/               # Hero, Why Choose, Process, FAQ sections
│   ├── shared/             # WhatsApp float, Lead popup, Loading screen
│   └── ui/                 # Reusable: SectionHeader, Cards, Reveal, Counter
├── data/                   # All site content (projects, services, etc.)
├── types/                  # TypeScript interfaces
└── lib/                    # Utility functions
```

---

## 📄 Pages

| Route | Page |
|---|---|
| `/` | Home (Hero, Why Choose, Services, Projects, Process, FAQ, CTA) |
| `/about` | About (Story, Team, Values, Timeline) |
| `/services` | All 8 services with detailed cards |
| `/projects` | Filterable portfolio grid |
| `/projects/[slug]` | Individual project detail with gallery |
| `/floor-plans` | 6 ready-to-build plan categories |
| `/cost-estimator` | Interactive construction cost calculator |
| `/testimonials` | 6+ video + text testimonials |
| `/blog` | SEO blog with Sab Builders guides |
| `/contact` | Map, contact form, office details |
| `/consultation` | 3-step lead capture form |

---

## 🎨 Design System

### Colors
```css
--navy:   #1a3a8f  (Primary brand)
--gold:   #c9973a  (Premium accent)
--charcoal: #1c1c1e (Text/dark)
--steel:  #718096  (Muted text)
--off-white: #f8f7f4 (Section backgrounds)
```

### Typography
- **Display/Headings:** Cormorant Garamond (serif, luxury feel)
- **Body/UI:** Outfit (geometric sans-serif, modern clean)

### Animation Philosophy
- Scroll-triggered reveals with `framer-motion` + `useInView`
- Parallax hero via `useScroll` + `useTransform`
- Staggered card animations with delay offsets
- Spring-based counters for statistics
- Before/After image slider (mouse/touch drag)

---

## 🔧 Configuration

### Email Setup (Resend)
1. Create account at [resend.com](https://resend.com)
2. Add `RESEND_API_KEY` to `.env.local`
3. Uncomment email code in `src/app/api/contact/route.ts`
4. Update sender domain to your verified domain

### Adding New Projects
Edit `src/data/index.ts` → `projects` array.

### Adding Blog Posts
Edit `src/data/index.ts` → `blogPosts` array.  
For dynamic CMS, integrate **Sanity** or **Contentful** by replacing the data imports.

---

## 🚢 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com).

**Required Environment Variables on Vercel:**
- `RESEND_API_KEY`
- `NEXT_PUBLIC_SITE_URL`

---

## 📈 SEO Features

- `<title>` and `<meta description>` per page via `next/metadata`
- JSON-LD structured data (LocalBusiness schema)
- Open Graph + Twitter Card meta tags
- Geo meta tags for Kerala/Kochi local SEO
- Semantic HTML with proper heading hierarchy
- Next.js Image Optimization (WebP, AVIF, lazy loading)
- Static generation for all content pages

---

## 📱 Responsive Breakpoints

| Breakpoint | Width |
|---|---|
| Mobile | < 640px |
| Tablet | 640px – 1024px |
| Desktop | > 1024px |

---

## 📞 Business Info

**Sab Builders**  
Opposite North Railway Station, Ernakulam, Kochi, Kerala 682018  
📞 +91 484 200 0000  
📧 info@keralaconstruction.in  
🌐 keralaconstruction.in

---

*Built with ❤️ for Kerala's finest home builders.*
