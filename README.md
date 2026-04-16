# Ved Patel - Cinematic AI System Portfolio

An ultra-premium, dark cinematic portfolio experience that opens like an AI interface and then morphs into a polished personal system for Ved Patel.

## ✨ Features

- **Opening Boot Sequence**: Cinematic AI-style startup with typing logs, flicker, and smooth handoff
- **Premium Design**: Apple-level clean UI with glassmorphism panels and generous spacing
- **Dark Theme**: Near-black background with subtle electric blue and violet accents
- **Smooth Animations**:
   - Framer Motion for component motion
   - GSAP ScrollTrigger for story-driven section transitions
   - Three.js for subtle 3D particles and atmosphere
   - 3D tilt effects on cards and images
- **Responsive Design**: Mobile, tablet, and desktop ready
- **Performance Optimized**: Lazy-loaded Three.js background and smooth interactions
- **Interactive Elements**: Magnetic buttons, glow effects, cursor bloom, hover states
- **Sections**:
  - Hero with animated gradient background
  - About with 3D image tilt
  - Skills with interactive cards
  - Projects showcase
  - Resume & Experience
  - Contact form with validation

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Advanced animations
- **GSAP** - Smooth scrolling and transitions
- **Three.js** - Subtle background particles and system atmosphere

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone or navigate to the project directory
```bash
cd ved-portfolio
```

### 2. Install dependencies
```bash
npm install
```

This installs the runtime and TypeScript dependencies, including the Three.js type package used by the cinematic background.

### 3. Start the development server
```bash
npm run dev
```

The application will open at `http://localhost:5173` (default Vite port).

### 4. Build for production
```bash
npm run build
```

### 5. Preview production build
```bash
npm run preview
```

## 📂 Project Structure

```
ved-portfolio/
├── src/
│   ├── components/
│   │   ├── BootSequence.tsx      # Cinematic AI startup overlay
│   │   ├── CursorGlow.tsx        # Subtle cursor bloom effect
│   │   ├── SystemBackground.tsx # Lazy-loaded Three.js particle field
│   │   ├── Navbar.tsx           # Navigation with blur effect
│   │   ├── Hero.tsx             # Main hero section with animations
│   │   ├── About.tsx            # About section with 3D effects
│   │   ├── Skills.tsx           # Skills grid with cards
│   │   ├── Projects.tsx         # Project showcase with expand overlay
│   │   ├── Resume.tsx           # Experience & education timeline
│   │   ├── Contact.tsx          # Contact form & social links
│   │   ├── Button.tsx           # Reusable button component
│   │   ├── Card.tsx             # Reusable card component with tilt
│   │   ├── Section.tsx          # Section wrapper component
│   │   └── index.ts             # Component exports
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # React entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies and scripts
```

## 🎨 Design Details

### Color Scheme
- **Background**: Near-black (#050505)
- **Secondary**: Dark gray (#1a1a1a)
- **Primary Accent**: Electric blue (#00d4ff)
- **Secondary Accent**: Violet (#b026ff)
- **Text**: White/soft gray

### Typography
- **Headings**: Space Grotesk / Orbitron (futuristic feel)
- **Body**: Inter (clean and readable)

### Animations
- Cinematic GSAP ScrollTrigger storytelling
- Staggered component reveals
- Hover effects with scale and glow
- 3D tilt on cards
- Parallax mouse effects
- Floating particle background
- Cursor glow bloom
- Boot sequence transition

## 🔧 Customization

### Update Personal Information

1. **Hero Section** - Edit [src/components/Hero.tsx](src/components/Hero.tsx):
   - Change name, title, and description
   - Update the hero reveal timing if needed

2. **About Section** - Edit [src/components/About.tsx](src/components/About.tsx):
   - Update about text
   - Replace image placeholder with your photo

3. **Skills** - Edit [src/components/Skills.tsx](src/components/Skills.tsx):
   - Add/remove skill categories
   - Update skills list

4. **Projects** - Edit [src/components/Projects.tsx](src/components/Projects.tsx):
   - Add your projects
   - Update GitHub and live demo links

5. **Resume** - Edit [src/components/Resume.tsx](src/components/Resume.tsx):
   - Add your experience and education
   - Update dates and descriptions

6. **Contact** - Edit [src/components/Contact.tsx](src/components/Contact.tsx):
   - Update social media links
   - Configure form submission (add your backend)

7. **Boot Sequence** - Edit [src/components/BootSequence.tsx](src/components/BootSequence.tsx):
   - Change the startup messages and timing

### Add Project Images

1. Create a `public` folder in the root directory
2. Add project images to `public/images/`
3. Update Projects.tsx with image paths

The current project cards use generated SVG previews so the experience stays self-contained until you replace them with real images.

### Customize Colors

Edit [tailwind.config.js](tailwind.config.js):
```javascript
colors: {
  'accent-blue': '#00d4ff',
  'accent-violet': '#b026ff',
  // Add more colors
}
```

## 📱 Responsive Design

The website is fully responsive and looks great on:
- 📱 Mobile (320px and up)
- 📱 Tablet (768px and up)
- 💻 Desktop (1024px and up)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Vercel will automatically build and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Update `vite.config.ts` with your repo name
2. Run: `npm run build`
3. Push the `dist` folder to `gh-pages` branch

## ⚡ Performance

- **Vite**: ~300ms cold start time
- **Optimized Bundles**: Tree-shaking enabled
- **CSS**: Minified through Tailwind
- **Images**: Lazy loading ready
- **Animations**: GPU-accelerated

## 📝 Best Practices Implemented

- ✅ Component-based architecture
- ✅ Reusable components (Button, Card, Section)
- ✅ TypeScript for type safety
- ✅ Responsive design first
- ✅ Smooth animations and transitions
- ✅ Accessible color contrast
- ✅ SEO-friendly structure
- ✅ Performance optimized

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Ved Patel** - Computer Science Student

- GitHub: [@vedpatel](https://github.com/vedpatel)
- LinkedIn: [Ved Patel](https://linkedin.com/in/vedpatel)
- Email: vedpatel@example.com

## 🆘 Support

If you encounter any issues:

1. Check that all dependencies are installed: `npm install`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Clear Vite cache: `rm -rf dist`
4. Restart dev server: `npm run dev`

## 🔗 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/gsap/)
- [Three.js](https://threejs.org)

---

**Happy Coding! 🚀**
