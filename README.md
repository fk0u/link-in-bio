# 🚀 KOU.LINK-IN_BIO

![KOU Banner](/avatars/kou-avatar.jpg)

**Awwwards-Level Link-in-Bio Site built with Astro 4.x, React, Qwik, and TailwindCSS.**

> "Creative Engineer | Samarinda → World 🌍"

## ✨ Features

- **⚡ Blazing Fast**: Built on Astro's zero-JS-by-default architecture.
- **🎨 Cyber-Neon Aesthetics**: Custom Tailwind theme with glassmorphism and neon glows.
- **🏝️ Framework Agnostic**: Uses React for 3D cards and Qwik for lightweight interactions (Theme Toggle).
- **📊 Live GitHub Stats**: Fetches real-time data from GitHub API.
- **🎵 Apple Music Embed**: Show what you're listening to.
- **📱 PWA Ready**: Installable on mobile devices.
- **✨ Immersive Interactions**: tsparticles background, 3D tilt effects, and Framer Motion animations.

## 🛠️ Tech Stack

- **Framework**: [Astro 4.x](https://astro.build)
- **Styling**: [TailwindCSS](https://tailwindcss.com) + Custom Plugins
- **UI Components**: React 18, Qwik
- **Animations**: Framer Motion, GSAP, Vanilla Tilt, tsParticles
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/fk0u/kou-sozo.git
    cd kou-sozo
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Run development server**:

    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 🎨 Customization

### Links Data

Edit `src/data/links.ts` to update your social links and portfolio items.

### Avatar

Replace `public/avatars/kou-avatar.jpg` with your own photo.

### Thumbnails

Place your project screenshots in `public/thumbs/` and update references in `src/data/links.ts`.

### Apple Music

Update the iframe source in `src/components/ApplePlaylist.astro` with your playlist embed code.

## 📦 Deployment

This project is configured for **Vercel**.

1.  Push to GitHub.
2.  Import project in Vercel.
3.  Framework Preset: **Astro**.
4.  Deploy! 🚀

---

Made with ❤️ in Samarinda.
