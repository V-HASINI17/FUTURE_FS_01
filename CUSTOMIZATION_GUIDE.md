# Portfolio Customization Guide

Quick reference for customizing your portfolio to match your personal brand.

---

## 🎨 Color Customization

### Edit in `tailwind.config.js`

```javascript
colors: {
  dark: {
    50: '#f0f0f5',    // Lightest text
    100: '#e0e0ea',
    200: '#a0a0b0',   // Secondary text
    300: '#808090',
    400: '#606070',
    500: '#404050',
    600: '#303040',
    700: '#1c1c28',   // Cards
    800: '#12121a',   // Secondary bg
    900: '#0a0a0f',   // Primary bg
  },
  accent: {
    cyan: '#64ffda',     // Main accent
    blue: '#00b4d8',     // Secondary accent
    purple: '#7c3aed',   // Alternative
    pink: '#ec4899',     // Alternative
  },
}
```

### Quick Color Changes

**Change Main Accent (Cyan)**
Find `#64ffda` and `#00b4d8` globally, replace with your colors

**Change Background**
Edit `dark.900` and `dark.800` for different theme

**Change Text Colors**
Edit `dark.50` and `dark.200` for text brightness

---

## ✏️ Content Customization

### Update Hero Section
File: `src/components/Hero.jsx`

```jsx
// Change name
<span className="text-gradient">Hasini.</span>

// Change title
<p className="text-xl md:text-2xl text-dark-300 font-heading mb-4">
  Full-Stack Developer & Problem Solver
</p>

// Change description
<motion.p className="text-dark-200 text-lg md:text-xl...">
  Your new description here
</motion.p>
```

### Update About Section
File: `src/components/About.jsx`

```jsx
// Change about text
I'm a passionate Computer Science student...

// Update education
<div className="glass p-4 rounded-lg">
  <p className="font-semibold">Your Degree</p>
  <p>Your University (Years)</p>
  <p className="text-accent-cyan">Your CGPA</p>
</div>

// Update stats
const stats = [
  { icon: Code, label: 'Projects Built', value: '10+' },
  // Add your stats
];
```

### Update Skills Section
File: `src/components/Skills.jsx`

```jsx
const skillCategories = [
  {
    title: 'Frontend',
    color: 'from-blue-500 to-cyan-400',
    skills: ['React.js', 'Tailwind CSS', ...],
  },
  // Add or modify categories
];
```

### Update Projects
File: `src/components/Projects.jsx`

```jsx
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description here',
    techStack: ['React', 'Node.js'],
    github: 'https://github.com/yourrepo',
    live: 'https://live-demo-url.com',
    color: 'from-blue-500 to-cyan-400',
  },
  // Add more projects
];
```

### Update Contact Info
File: `src/components/ContactForm.jsx` and `Footer.jsx`

```jsx
// Email
<a href="mailto:your@email.com">your@email.com</a>

// LinkedIn
<a href="https://linkedin.com/in/yourprofile">Your Name</a>

// GitHub
<a href="https://github.com/yourusername">yourusername</a>
```

---

## 🎬 Animation Customization

### Change Animation Speed
File: `src/components/*.jsx`

```jsx
// Default: duration 0.8
transition={{ duration: 0.8, ease: 'easeOut' }}

// Faster animation
transition={{ duration: 0.5, ease: 'easeOut' }}

// Slower animation
transition={{ duration: 1.2, ease: 'easeOut' }}
```

### Change Stagger Delay
```jsx
transition: {
  staggerChildren: 0.2,  // Delay between items
  delayChildren: 0.1,    // Initial delay
}
```

### Disable Animations (if too slow)
Simply remove `motion.` from components:
```jsx
// Before
<motion.div variants={itemVariants}>

// After (for static version)
<div>
```

---

## 🌐 Social Links

Update in multiple places:

### Navbar/Footer
- `src/components/Navbar.jsx`
- `src/components/Footer.jsx`
- `src/components/Hero.jsx`

```jsx
<a href="https://github.com/YOUR_USERNAME" target="_blank">
  <Github size={28} />
</a>

<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">
  <Linkedin size={28} />
</a>

<a href="mailto:your@email.com">
  <Mail size={28} />
</a>
```

---

## 📄 Resume Setup

### Replace Text Resume with PDF

1. Get your actual PDF resume
2. Place it in `public/resume.pdf`
3. Current code will automatically serve it

```javascript
// In Hero.jsx and About.jsx
const handleDownloadResume = () => {
  const link = document.createElement('a');
  link.href = '/resume.pdf';  // ← Points to public folder
  link.download = 'Vegesna_Hasini_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
```

---

## 📱 Responsive Design Tweaks

### Breakpoints (in Tailwind)
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### Using Breakpoints
```jsx
<div className="text-sm md:text-lg lg:text-2xl">
  Text size: small on mobile, large on desktop
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  1 column on mobile, 2 on tablet, 3 on desktop
</div>
```

---

## 🎯 Button Customization

### Primary Button (Gradient)
```jsx
<button className="btn-primary">
  Text
</button>
```

### Secondary Button (Glass)
```jsx
<button className="btn-secondary">
  Text
</button>
```

### Change Button Colors
Edit in `index.css` under `@layer components`

---

## 🔧 Font Customization

### Change Fonts
File: `tailwind.config.js`

```javascript
fontFamily: {
  sans: ['YourFont', '-apple-system', 'sans-serif'],
  heading: ['YourHeadingFont', '-apple-system', 'sans-serif'],
}
```

### Import Custom Fonts
In `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

---

## 🎨 Component-Specific Changes

### Section Spacing
Edit padding in sections:
```jsx
<section className="section py-24 px-4">
  {/* py-24 = padding-top and bottom: 6rem (96px) */}
  {/* Change to py-16, py-32, etc. */}
</section>
```

### Card Hover Effects
```jsx
whileHover={{ y: -8 }}  // Move up 8px on hover
whileHover={{ scale: 1.05 }}  // Scale up 5% on hover
whileHover={{ scale: 1.02 }}  // Subtle scale
```

### Grid Columns
```jsx
<div className="grid md:grid-cols-2 lg:grid-cols-3">
  {/* md: 2 columns, lg: 3 columns */}
  {/* Change numbers for more/fewer columns */}
</div>
```

---

## 🚀 Performance Tips

### Optimize Images
Place images in `public/` folder:
```jsx
<img src="/image-name.jpg" alt="Description" />
```

### Lazy Loading
```jsx
<img src="/image.jpg" alt="..." loading="lazy" />
```

### Code Splitting
Vite automatically handles this - no changes needed

---

## 🐛 Common Customizations

### Change Background Gradient
File: `src/App.jsx`

```jsx
<div className="bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900">
  {/* Change gradients:
      bg-gradient-to-r (left to right)
      bg-gradient-to-b (top to bottom)
      bg-gradient-to-br (top-left to bottom-right)
  */}
</div>
```

### Change Section Title Style
File: Components (e.g., `Skills.jsx`)

```jsx
<h2 className="text-5xl md:text-6xl font-black font-heading">
  My <span className="text-gradient">Skills</span>
</h2>

{/* Change text-5xl to text-4xl, text-7xl, etc. */}
{/* Change font-black to font-bold, font-extrabold, etc. */}
```

### Add/Remove Elements
Simply delete or duplicate component sections:
```jsx
{/* Delete these lines to remove */}
<motion.div variants={itemVariants}>
  Content to remove
</motion.div>
```

---

## 📚 Useful Tailwind Classes

### Spacing
```
p-4 = padding: 1rem (16px)
m-4 = margin: 1rem (16px)
px-6 = padding horizontal: 1.5rem
py-3 = padding vertical: 0.75rem
gap-4 = gap: 1rem (for flex/grid)
```

### Text
```
text-sm = small text
text-lg = large text
font-bold = bold text
text-center = center align
text-dark-50 = color (light text)
```

### Colors
```
bg-dark-900 = dark background
text-accent-cyan = cyan text
border-accent-cyan = cyan border
hover:text-accent-cyan = hover effect
```

### Sizing
```
w-full = width: 100%
h-auto = auto height
max-w-7xl = max-width container
rounded-lg = border radius
```

---

## 🆘 If Something Breaks

### Step 1: Check Console
Open DevTools (F12) and look for errors

### Step 2: Verify Syntax
Make sure parentheses, brackets match

### Step 3: Restart Dev Server
```bash
npm run dev
```

### Step 4: Clear Cache
```bash
Ctrl + Shift + Delete  # Browser cache
```

### Step 5: Rebuild
```bash
npm run build
```

---

## ✨ Final Tips

1. **Keep Backups** - Copy files before major changes
2. **Test on Mobile** - Always check responsive view
3. **Use DevTools** - Inspect elements to find class names
4. **Read Comments** - Code has helpful comments
5. **One Change at a Time** - Makes debugging easier

---

Happy Customizing! 🎨✨

For more help, check:
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [React Hooks Guide](https://react.dev/reference/react/hooks)
