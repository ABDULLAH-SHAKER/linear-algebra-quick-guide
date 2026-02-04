# Linear Algebra Exam Quick Guide

A responsive educational landing page built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Fast-track methods for your makeup exam.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (utility-only, no external UI libraries)
- **Fonts:** System / Inter

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  page.tsx          → Main landing page
  layout.tsx        → Root layout
/components
  Header.tsx        → Hero with icon, title, subtitle
  GuideCard.tsx     → Card for each exam section
  Badge.tsx         → Q1, time, highlight badges
  CodeBlock.tsx     → Monospace formula/code block
/styles
  globals.css       → Tailwind + base styles
```

## Features

- Purple → blue gradient background
- Card-based layout with rounded corners and shadows
- Section badges (Q1, Q2, …) and time estimates (e.g. ⏱ 3–4 min)
- “Fastest method” highlighted boxes
- Code/formula blocks with monospace font
- Mobile-first responsive design
- Semantic HTML and accessible components

## Build

```bash
npm run build
npm start
```

## License

MIT
