# Installation & Setup Guide

## Prerequisites

Ensure you have the following installed:
- **Node.js** v16 or higher - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A code editor like VS Code

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd ved-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion
- GSAP
- Three.js
- TypeScript
- And more...

### 3. Start Development Server
```bash
npm run dev
```

The server will start and display:
```
  VITE v5.4.21  ready in 1000 ms
  ➜  Local:   http://localhost:5173/
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the portfolio live!

## Available Scripts

### Development
```bash
npm run dev    # Start dev server with hot reload
```

### Production Build
```bash
npm run build  # Build optimized production files
npm run preview # Preview production build locally
```

## Project Structure

```
ved-portfolio/
│
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   ├── Contact.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Section.tsx
│   │   └── index.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets (create if needed)
├── index.html              # HTML template
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── README.md               # Full documentation
```

## Configuration Files

### `vite.config.ts`
Vite build configuration. Includes React support via Vitejs plugin.

### `tailwind.config.js`
Tailwind CSS configuration with custom colors:
- `dark`: #0a0a0a
- `dark-secondary`: #1a1a1a
- `accent-blue`: #00d4ff
- `accent-violet`: #b026ff

### `tsconfig.json`
TypeScript configuration with React JSX support.

### `package.json`
Project metadata and dependencies.

## Customization

### Update Personal Information

**Hero Section** - `src/components/Hero.tsx`:
```typescript
"Ved Patel"                              // Change name
"Building Intelligent Systems..."       // Change tagline
```

**About Section** - `src/components/About.tsx`:
```typescript
// Update about text, replace image placeholder
```

**Skills** - `src/components/Skills.tsx`:
```typescript
const skillCategories = [
  // Add/remove skill categories
];
```

**Projects** - `src/components/Projects.tsx`:
```typescript
const projects = [
  // Add your projects here
];
```

**Contact Links** - `src/components/Contact.tsx`:
```typescript
const socialLinks = [
  // Update GitHub, LinkedIn, Twitter, Email
];
```

## Troubleshooting

### Issue: `npm install` fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
```

### Issue: Dev server won't start
**Solution:**
```bash
# kill port 5173 if it's in use, or use different port
npm run dev -- --port 3000
```

### Issue: Build errors
**Solution:**
```bash
# Clear dist folder
rm -rf dist

# Rebuild
npm run build
```

### Issue: TypeScript errors
**Solution:**
Ensure all components are properly typed with `React.FC<Props>`.

## Performance Tips

1. **Images**: Compress project images before adding
2. **Animations**: Use `will-change` CSS for better performance
3. **Components**: Lazy load non-critical sections if needed
4. **Build**: Always run `npm run build` before deploying

## Next Steps

1. ✅ Customize all personal information
2. ✅ Add project images and descriptions
3. ✅ Update resume/CV
4. ✅ Add social media links
5. ✅ Test thoroughly
6. ✅ Deploy to production

## Deployment Options

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
1. `npm run build`
2. Drag `dist` folder to Netlify

### GitHub Pages
Configure `vite.config.ts` and push to `gh-pages` branch

## Browser DevTools

Press `F12` to open DevTools and:
- Check responsive design
- Inspect component styles
- Debug animations
- Monitor network requests

## Getting Help

1. Check [README.md](../README.md) for full documentation
2. Check [QUICK_START.md](../QUICK_START.md) for quick guide
3. Review `.tsx` component files for implementation details
4. Check official docs: [React](https://react.dev), [Vite](https://vitejs.dev), [Tailwind](https://tailwindcss.com)

## Additional Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [GSAP Docs](https://greensock.com/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**You're all set! Happy coding! 🚀**
