# Rawdah Labs Website

Industrial cybersecurity solutions website built with React, TypeScript, and Tailwind CSS.

## Project Structure

```
rawdahlabs-website/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Section.tsx
│   │   ├── cards/          # Specialized card components
│   │   │   ├── CapabilityCard.tsx
│   │   │   ├── IndustryCard.tsx
│   │   │   └── StatCard.tsx
│   │   ├── layout/         # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   └── sections/       # Page sections
│   │       ├── HeroSection.tsx
│   │       ├── StatsSection.tsx
│   │       ├── PlatformOverviewSection.tsx
│   │       ├── IndustriesSection.tsx
│   │       └── WhyRawdahSection.tsx
│   ├── pages/              # Page components
│   │   ├── HomePage.tsx
│   │   ├── PlatformPage.tsx
│   │   ├── IndustriesPage.tsx
│   │   ├── AboutPage.tsx
│   │   └── ContactPage.tsx
│   ├── content/            # Centralized content
│   │   ├── site-content.ts
│   │   ├── platform-content.ts
│   │   ├── industries-content.ts
│   │   └── about-content.ts
│   ├── styles/             # Design system
│   │   └── design-tokens.ts
│   ├── App.tsx             # Main app with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets (add images here)
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```