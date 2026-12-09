# Mythri Digital

A responsive Mythri Digital homepage built with React, TypeScript, Vite, and Tailwind CSS 4. It includes a sticky multilevel navigation, service overview, process steps, business section, insights, contact CTA, and footer.

## Run locally

```sh
npm install
npm run dev
```

## Validate

```sh
npm run build
npm run lint
```

## Source structure

```text
src/
  components/
    footer.tsx       Site footer and footer link groups
    header.tsx       Sticky responsive navigation and nested menus
    sections.tsx     Hero and homepage sections
    services-section.tsx
                     Tabbed, auto-scrolling services carousel
  data/
    footer.ts        Footer navigation data
    home.ts          Homepage section data
    services.ts      Prime Customer and Businesses service cards
  pages/
    index.tsx        Homepage composition
  styles/
    index.css        Tailwind import and global styles
  types/
    footer.ts        Footer data types
    home.ts          Homepage data types
    icons.ts         Shared icon types
    navigation.ts    Navbar types
    services.ts      Service carousel types
  main.tsx           React entry point
```
