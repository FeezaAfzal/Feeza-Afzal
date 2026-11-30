# Feeza Afzal — Official Portfolio Website 🌟

> **Live Deployment:** [https://feeza-afzal.vercel.app/](https://feeza-afzal.vercel.app/)

Welcome to the official source repository for the personal portfolio of **Feeza Afzal** — Computer Science Undergraduate at Government College Women University Sialkot (GCWUS), Graphic Designer, Web Developer, and Content Writer.

---

## 📌 Overview

This portfolio is a bespoke, responsive web application engineered to showcase Feeza Afzal's diverse multidisciplinary expertise spanning **Front-End Web Development**, **Visual & Graphic Design**, **Print-on-Demand Illustration**, **Technical & Creative Writing**, and **Academic & Professional Credentials**.

The portfolio embodies a **"Midnight & Gold"** dark luxury editorial design language with smooth animations, high-contrast typography, interactive modal lightboxes, and categorized project/credential exploration.

---

## 🚀 Live Demo & Links

- **Live Website:** [https://feeza-afzal.vercel.app/](https://feeza-afzal.vercel.app/)
- **LinkedIn Profile:** [linkedin.com/in/feeza-afzal-72482b395](https://www.linkedin.com/in/feeza-afzal-72482b395)
- **Instagram Profile:** [instagram.com/feeza.afzal](https://www.instagram.com/feeza.afzal?igsh=YXVyZW5icHU2Zjcx)
- **Medium Publications:** [medium.com/@pixelperfecter1234](https://medium.com/@pixelperfecter1234)
- **TeePublic Store:** [tee.pub/lic/b2iJ486NGDA](https://tee.pub/lic/b2iJ486NGDA)
- **Direct Email:** [pixelperfecter1234@gmail.com](mailto:pixelperfecter1234@gmail.com)

---

## ✨ Key Features & Highlights

- 🎨 **Midnight & Gold Dark Theme**: High-contrast, luxurious dark palette (`#060913` midnight canvas, `#0c1222` navy cards, `#D4AF37` metallic gold accents, and `#F9F6EE` ivory text).
- 🔍 **Interactive Certificate Lightbox Modal**:
  - Full-screen interactive modal popup with backdrop blur.
  - Smooth vertical image scrolling (`overflow-y: auto`) for high-resolution certificate viewing.
  - Keyboard accessibility with `Esc` key dismiss and background scroll locking.
  - Secondary direct link to open the full-resolution asset.
- ⚡ **"What I Can Help You With" Quick Client Guide**:
  - 3-Column client overview highlighting Web Development, Graphic Design, and Content services.
- 💼 **Categorized Project Portfolio**:
  - Live filtering across **Web Development**, **Graphic Design**, and **Content / Writing**.
  - Interactive project detail modal cards with technology tags, case summaries, and external live links (e.g., Xeron Sports, TeePublic SFA Store, Amazon KDP eBook).
- 🎓 **Education & Verified Credentials**:
  - Dynamic searchable & filterable grid of technical certifications, competitive medals (e.g., *AwakeneN National Science Talent Hunt*, *APSACS Sports Gala*), and AI qualifications.
- 📱 **Fully Responsive & Accessible**:
  - Fluid mobile-first navigation drawer with backdrop blur.
  - Fully semantic HTML elements with distinct ARIA attributes and keyboard navigation.
- 📬 **Interactive Contact Hub**:
  - Direct inquiry form with field validation and interactive feedback states.
  - Quick-connect cards for Email, LinkedIn, Instagram, and Location.

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Framework** | **React 19** | Component-driven declarative UI architecture |
| **Language** | **TypeScript 5.8** | Static type safety and strict schema definitions |
| **Build Tool** | **Vite 6** | Fast local development and optimized production bundling |
| **Styling** | **Tailwind CSS v4** | Modern utility-first CSS styling engine |
| **Animations** | **Motion (`motion/react`)** | Spring physics transitions, layout popups, and tab fades |
| **Icons** | **Lucide React** | Consistent, modern vector iconography |
| **Deployment** | **Vercel** | Global CDN edge hosting & continuous deployment |

---

## 📂 Project Architecture

```plaintext
feeza-afzal-portfolio/
├── public/                     # Static assets and favicons
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx    # Bio, education timeline, and credential summary
│   │   ├── CertificateModal.tsx# Interactive Lightbox Modal viewer for credentials
│   │   ├── CertificatesSection.tsx # Filterable credentials & awards gallery
│   │   ├── ContactSection.tsx  # Contact form, response time banner, social cards
│   │   ├── Footer.tsx          # Quick links, copyright, and back-to-top button
│   │   ├── HomeSection.tsx     # Hero banner, Quick Client Guide, and service pillars
│   │   ├── Navbar.tsx          # Fixed header with active tab indicator & mobile menu
│   │   └── WorkSection.tsx     # Portfolio project showcase & interactive modal cards
│   ├── data.ts                 # Centralized content, projects, education, and certificates
│   ├── types.ts                # TypeScript interfaces and enum type definitions
│   ├── App.tsx                 # Root layout and section navigation manager
│   ├── main.tsx                # React DOM root entry point
│   └── index.css               # Global Tailwind CSS imports & custom utility rules
├── index.html                  # HTML document template with typography fonts
├── metadata.json               # Application metadata configuration
├── package.json                # Project dependencies & npm run scripts
├── tsconfig.json               # TypeScript compiler configuration
└── vite.config.ts              # Vite bundler & Tailwind plugin configuration
```

---

## 💻 Local Development Setup

Follow these instructions to run the portfolio locally on your machine:

### Prerequisites
- **Node.js** (v18.x or later recommended)
- **npm**, **yarn**, or **pnpm**

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/feeza-afzal-portfolio.git
cd feeza-afzal-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the port specified in terminal).

### 4. Build for Production
```bash
npm run build
```
This outputs an optimized, production-ready static build inside the `dist/` directory.

### 5. Typecheck & Lint
```bash
npm run lint
```

---

## 🚢 Deployment to Vercel

This project is configured for one-click deployment on [Vercel](https://vercel.com/):

1. Push your code to a GitHub repository.
2. Log in to [Vercel Dashboard](https://vercel.com/) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Select **Vite** as the Framework Preset (Vercel automatically detects `npm run build` and the `dist` output folder).
5. Click **Deploy**.

---

## 📬 Contact & Connect

- **Name:** Feeza Afzal
- **Email:** [pixelperfecter1234@gmail.com](mailto:pixelperfecter1234@gmail.com)
- **LinkedIn:** [Feeza Afzal on LinkedIn](https://www.linkedin.com/in/feeza-afzal-72482b395)
- **Instagram:** [@feeza.afzal](https://www.instagram.com/feeza.afzal?igsh=YXVyZW5icHU2Zjcx)
- **Location:** Sialkot, Pakistan

---

*© 2026 Feeza Afzal. Crafted with precision, creativity, and modern web standards.*
