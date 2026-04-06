# SoftSell Marketing Page

Single-page marketing website built with React and Vite for the Credex web development internship assignment.

## Features Implemented

- Responsive hero section with a glassmorphism metrics panel, revised messaging, and CTA buttons
- "How It Works" section rebuilt as a connected horizontal step indicator on desktop and stacked flow on mobile
- "Why Choose Us" section with animated benefit tiles using Framer Motion
- Customer testimonials with dummy reviewer details
- Contact / lead form with frontend-only validation, floating labels, and a dynamic valuation badge
- Mocked AI chat widget with preset questions, typing indicator, and floating glass treatment
- Manual light/dark mode toggle
- Sticky blurred header, recent payout toast, and infinite trusted-logo carousel
- SEO-focused page title, description, keywords, and theme color
- Refactored code structure with shared content data and reusable section heading component

## Design Choices

- Shifted the UI to a professional blue-and-slate palette with amber highlights to align more closely with trust, finance, and enterprise software cues
- Switched typography to `Inter` and `Plus Jakarta Sans` per the revision guidance for a more contemporary SaaS presentation
- Moved content into structured data and reusable components so the app is easier to iterate on than the original single-file version
- Used motion sparingly for emphasis: animated workflow rails, hover states, toast entrance, and chat typing feedback

## Time Spent

Approximately 4 hours including the initial build, full refactor, revision-driven UI improvements, dependency updates, and verification.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
