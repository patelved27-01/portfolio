# Copilot Instructions for Ved's Portfolio Project

This file provides Copilot with context-specific instructions for this portfolio project.

## Project Overview

**Project Name:** Ved Patel's Premium Portfolio Website
**Description:** A futuristic, dark-themed personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and GSAP
**Tech Stack:** React 18, TypeScript, Tailwind CSS, Framer Motion, GSAP, Vite

## Project Structure

```
src/
├── components/         # Reusable React components
├── App.tsx            # Main app wrapper
├── main.tsx           # React entry point
└── index.css          # Global styles

Configuration files:
- vite.config.ts      # Vite bundler config
- tailwind.config.js  # Tailwind CSS config
- tsconfig.json       # TypeScript config
```

## Key Files & Their Purpose

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main application container with GSAP scroll setup |
| `src/components/Hero.tsx` | Landing section with animations and CTA |
| `src/components/Navbar.tsx` | Navigation with sticky blur effect |
| `src/components/Button.tsx` | Reusable button with magnetic hover effect |
| `src/components/Card.tsx` | Reusable card component with 3D tilt |
| `src/components/Section.tsx` | Wrapper for consistent section styling |

## Design System

**Colors:**
- Background: `#0a0a0a` (dark)
- Secondary: `#1a1a1a` (dark-secondary)
- Accent 1: `#00d4ff` (accent-blue)
- Accent 2: `#b026ff` (accent-violet)

**Typography:**
- Headings: Space Grotesk (futuristic)
- Body: Inter (clean, readable)

**Animations:**
- Framer Motion for component animations
- GSAP for smooth scrolling and staggered animations

## Code Style Guidelines

1. **Components:** Use functional components with hooks
2. **Types:** Use TypeScript for all components
3. **Props:** Define interfaces before component
4. **Styling:** Use Tailwind CSS classes, custom CSS in index.css
5. **Animations:** Use Framer Motion's `motion` components

### Component Template

```typescript
import { motion } from 'framer-motion';

interface ComponentProps {
  // Define props here
}

export const Component: React.FC<ComponentProps> = ({ /* props */ }) => {
  return (
    <motion.div>
      {/* Component content */}
    </motion.div>
  );
};
```

## Common Tasks

### Add a New Section
1. Create component: `src/components/NewSection.tsx`
2. Use `Section` wrapper for consistent styling
3. Import in `App.tsx`
4. Add to navigation in `Navbar.tsx`

### Add a New Project
Edit `src/components/Projects.tsx`:
```typescript
const projects = [
  {
    id: 7,
    title: "Your Project",
    description: "Description",
    tags: ["Tag1", "Tag2"],
    link: "#",
    github: "https://github.com/..."
  }
];
```

### Update Skills
Edit `src/components/Skills.tsx` `skillCategories` array

### Change Colors
Edit `tailwind.config.js` colors section

### Update Personal Info
- Hero: `src/components/Hero.tsx`
- About: `src/components/About.tsx`
- Contact: `src/components/Contact.tsx`
- App footer: `src/App.tsx`

## Development Workflow

1. **Start dev server:** `npm run dev`
2. **Edit files:** Changes auto-reload (HMR)
3. **Build:** `npm run build`
4. **Preview:** `npm run preview`

## Best Practices

- ✅ Keep components small and focused
- ✅ Use TypeScript for type safety
- ✅ Leverage Tailwind for styling
- ✅ Use Framer Motion for animations
- ✅ Test responsive design
- ✅ Optimize images before adding
- ✅ Keep animations performant

## Performance Considerations

- Vite for fast bundling
- Tree-shaking enabled
- CSS minification via Tailwind
- GPU-accelerated animations
- Lazy loading ready (no route-based splitting yet)

## Deployment

- **Vercel:** Recommended, auto-deploys on push
- **Netlify:** Drag & drop `dist` folder
- **GitHub Pages:** Configure base in vite.config.ts

## Testing

Currently no automated tests configured. Add Jest/Vitest if needed:
```bash
npm install --save-dev vitest
```

## Environment Variables

None currently required. Add to `.env`:
```
REACT_APP_GITHUB=https://github.com/vedpatel
REACT_APP_EMAIL=vedpatel@example.com
```

## Accessibility

- Color contrast checked (WCAG AA)
- Semantic HTML in components
- Keyboard navigation supported
- Focus states visible
- Alt text for images

## SEO

- Semantic structure
- No meta tags configured yet (add in index.html)
- Mobile responsive
- Fast loading time

## Next Edition Improvements

- [ ] Add dark/light mode toggle
- [ ] Implement contact form backend
- [ ] Add blog section
- [ ] Add Three.js 3D background
- [ ] Add sound effects toggle
- [ ] Add analytics tracking
- [ ] Add testimonials section
- [ ] Add CMS integration

---

**Instructions for Copilot:** When editing this project, maintain the current design system, use TypeScript for all components, prioritize animations quality, and ensure mobile responsiveness. Keep the dark premium aesthetic and focus on user experience.
