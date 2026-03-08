# AnimMan Supply Co. — Next.js Website

A full animation supply company website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🎬 Features

- **Custom animated cursor** with lag-follow effect
- **Hero section** with canvas particle animation & glitch text effect
- **Product catalog** with category filtering
- **Studio features** section with stats
- **4-step process** walkthrough
- **Testimonials** from industry pros
- **Contact form** with submission handling
- **Newsletter signup** in footer
- **Animated marquee ticker**
- **Fully responsive** (mobile, tablet, desktop)
- **Dark brutalist aesthetic** — film-noir meets animation studio

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles, fonts, animations
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page composition
├── components/
│   ├── CustomCursor.tsx   # Animated cursor component
│   ├── Navbar.tsx         # Sticky navigation with mobile menu
│   ├── Hero.tsx           # Full-screen hero with canvas animation
│   ├── Products.tsx       # Product grid with category filter
│   ├── Studio.tsx         # Features & stats section
│   ├── Process.tsx        # 4-step order process
│   ├── Testimonials.tsx   # Client testimonials
│   ├── Contact.tsx        # Contact form
│   └── Footer.tsx         # Footer with links & newsletter
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--ink` | `#0a0a0a` (main background) |
| `--paper` | `#f5f0e8` (text/light) |
| `--accent` | `#ff3d00` (red-orange CTA) |
| `--gold` | `#e8c84a` (highlights) |
| `--steel` | `#2a2a2a` (card backgrounds) |
| `--mist` | `#b8b0a0` (secondary text) |

**Fonts:** Bebas Neue (display) · DM Sans (body) · Space Mono (labels/mono)

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## 📦 Customization

- Replace product data in `src/components/Products.tsx`
- Update company info in `src/components/Contact.tsx` and `Footer.tsx`
- Swap colors in `tailwind.config.js` and `globals.css`
- Add real product images by replacing emoji icons with `<Image>` components
"# codeandcanvas" 
