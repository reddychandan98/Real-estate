# Maison — Luxury Real Estate Template

A production-ready real estate website built with React + Vite. Elegant dark-luxury aesthetic with gold accents.

## 🚀 Deploy on Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**

No extra configuration needed. `vercel.json` handles SPA routing.

## 🛠️ Local Development

```bash
npm install
npm run dev
```

## 📦 Build for Production

```bash
npm run build
```

## 📁 Folder Structure

```
real-estate-template/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── FeaturedListings.jsx / .css
│   │   ├── PropertyCard.jsx / .css
│   │   ├── Stats.jsx / .css
│   │   ├── Testimonials.jsx / .css
│   │   ├── ContactSection.jsx / .css
│   │   └── Footer.jsx / .css
│   ├── data/
│   │   └── properties.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

## ✏️ Customization

- **Properties**: Edit `src/data/properties.js`
- **Colors**: CSS variables in `src/index.css`
- **Fonts**: Google Fonts in `index.html`
- **Brand name**: Search & replace `Maison`
