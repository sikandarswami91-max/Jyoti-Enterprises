# JYOTI ENTERPRISES — Frontend Website

Modern industrial manufacturing website for **JYOTI ENTERPRISES**, built with React.js (JavaScript), Vite, Tailwind CSS, Framer Motion, Lucide React, and Axios.

## Tech Stack

- **Framework:** React.js (JavaScript) + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **HTTP Client:** Axios

## Adding Your Original Logo & Product Photographs

Place your original files inside `frontend/public/assets/` using the paths configured in `src/config/siteConfig.js`:

- `public/assets/logo.png` — Original company logo
- `public/assets/products/hero-metal-components.jpg` — Hero metal component showcase
- `public/assets/products/ci-ring.jpg` — C.I. Ring
- `public/assets/products/industrial-metal-components.jpg` — Industrial Metal Components
- `public/assets/products/customized-components.jpg` — Customized Components
- `public/assets/products/other-job-work.jpg` — Other Job Work Products

## Configurable Business Details

- Set `VITE_API_URL` in `.env` to point to your Render backend URL.
- Set `VITE_COMPANY_ADDRESS` in `.env` (or update `src/config/siteConfig.js`) once the final manufacturing unit address is confirmed.
- Set `VITE_GOOGLE_MAPS_URL` in `.env` for a direct Google Maps embed/directions link.

## Local Development & Vercel Deployment

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

For **Vercel**, set **Root Directory** to `frontend`, **Build Command** to `npm run build`, **Output Directory** to `dist`, and add `VITE_API_URL` in Environment Variables.
