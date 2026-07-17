# 📸 Aksara Photography Portfolio

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-bd362f?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12-ff5a5f?style=for-the-badge&logo=motion)](https://motion.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

**Aksara Photography** is a premium, dark-themed, single-page photography portfolio website. Built using React 19, Vite, Tailwind CSS v4, and Motion, it features smooth, immersive animations, dynamic image galleries, and a fully customizable, configuration-driven architecture designed to showcase creative visual work in its best light.

---

## ✨ Features

- **🎬 Dynamic Hero Carousel:** Smooth fading background slideshow transitions displaying highlighted photography works.
- **🖼️ Masonry-Style Gallery Grid:** A responsive, grid-based gallery layout featuring hover zoom effects and instant caption overlays.
- **✨ Premium Dark Aesthetic:** Crafted using a curated dark-charcoal color palette (`#1a1a1a`) contrasted with an elegant gold-olive accent color (`#a8a04a`).
- **📱 Responsive & Accessible:** Designed with mobile-first responsiveness, featuring an animated side drawer navigation menu for smaller screens.
- **✉️ Seamless Inquiry System:** Integrated booking & contact form with email client redirect (`mailto`) and a floating quick-access WhatsApp button.
- **⚙️ Configuration-Driven Content:** Customize the entire website structure, branding, images, social links, and services purely via [src/config.ts](src/config.ts) without touching any layout components.

---

## 🛠️ Technology Stack

- **Framework:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (using the new `@theme` configuration system)
- **Animations:** [Motion (formerly Framer Motion)](https://motion.dev/) for high-performance React animations
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

Follow these steps to run the photography portfolio locally on your machine.

### Prerequisites

Ensure you have **Node.js** (v18 or higher recommended) and **npm** installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd Aksara_photography
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and set your variables:
   - Set the `GEMINI_API_KEY` to your Gemini API key (required if deploying or using Gemini API features).

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

### Production Build

To build the static application assets for production deployment:
```bash
npm run build
```
The output will be generated inside the `/dist` directory, ready to be hosted on platforms like Vercel, Netlify, or GitHub Pages.

---

## ⚙️ Configuration & Customization

The site content is completely modular. To update photos, links, or contact info, simply edit [src/config.ts](src/config.ts):

```typescript
export const siteConfig = {
  brandName: "Aksara",
  phone: "+1 234 567 890",
  // Edit navigation links, hero slider images, gallery images, services, and footer details here
};
```

---

## 📄 License

This project is open-source. Feel free to use it to showcase your photography or visual portfolio!
