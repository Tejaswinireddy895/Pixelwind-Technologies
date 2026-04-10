# Pixelwind Technologies — Next.js App

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & animations
│   └── (services)/         # Service sub-pages
│       ├── web-development/
│       ├── app-development/
│       ├── ui-ux-design/
│       ├── digital-marketing/
│       ├── cloud-devops/
│       ├── tech-consulting/
│       ├── qa-testing/
│       ├── sap-solutions/
│       ├── branding/
│       ├── bpo-kpo/
│       ├── mvp-development/
│       ├── machine-learning/
│       ├── geneai/
│       ├── datascience-analystics/
│       ├── business-intelligence/
│       ├── about/
│       ├── privacy-policy/
│       └── terms-and-conditions/
└── components/
    └── PixelwindApp.tsx    # Main application component
```

## ✅ Features
- Navbar shrinks into a pill/capsule on scroll (like Lomaa IT)
- Tech stack icons — animated marquee (2 rows, forward + reverse)
- Stats — count-up animation triggered on scroll into view
- Testimonials — 3 columns auto-scrolling upward continuously
- Services dropdown — stays open while moving pointer toward it
- No 404 / MIME errors — runs on Next.js dev server at localhost:3000
