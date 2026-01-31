# Slam Ruff Portfolio

A stunning, modern portfolio website built with **React.js**, featuring beautiful typography, animations, and an easy way to showcase your creative work.

## ✨ Features

- **Josefin Sans Typography** - Clean, modern font throughout
- **Font Awesome Icons** - Beautiful icons everywhere
- **Dark/Light Mode** - Toggle between themes
- **Animated Preloader** - Sleek loading animation
- **Custom Cursor** - Unique hover effects (on desktop)
- **Typing Effect** - Dynamic hero text animation
- **Count-Up Stats** - Animated statistics
- **Portfolio Filtering** - Filter by photos or videos
- **Lightbox Gallery** - Full-screen media viewing with navigation
- **Video Hover Preview** - Videos play on hover
- **Scroll Animations** - Elements animate into view
- **Smooth Scrolling** - Buttery smooth navigation
- **Fully Responsive** - Looks great on all devices
- **Mobile Navigation** - Hamburger menu for mobile
- **Back to Top Button** - Quick scroll to top
- **Contact Form** - Ready for integration

## 🚀 Quick Start (React)

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open http://localhost:5173 in your browser
4. Build for production: `npm run build`

## 📁 Adding Portfolio Items

### Step 1: Add Your Files
Drop your images and videos into the `public/portfolio` folder.

### Step 2: Update the Data
Open `src/data/portfolioData.js` and add your items:

```javascript
export const portfolioItems = [
  { type: 'image', src: '/portfolio/photo1.jpg', title: 'Urban Photography' },
  { type: 'image', src: '/portfolio/portrait.png', title: 'Portrait Session' },
  { type: 'video', src: '/portfolio/commercial.mp4', title: 'Brand Commercial' },
];
```

### Supported Formats
- **Images:** JPG, JPEG, PNG, GIF, WebP, SVG
- **Videos:** MP4, WebM, MOV

## 🎨 Customization

### Change Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary: #6c5ce7;        /* Main accent color */
    --secondary: #00cec9;      /* Secondary color */
    --accent: #fd79a8;         /* Accent highlights */
    --accent-alt: #fdcb6e;     /* Stars, badges */
}
```

### Update Content

- **Contact & Social:** Edit `src/data/siteData.js`
- **Hero Section:** `src/components/Hero.jsx`
- **About Section:** `src/components/About.jsx`
- **Services:** `src/components/Services.jsx`
- **Testimonials:** `src/components/Testimonials.jsx`

## 📱 Sections

1. **Hero** - Animated intro with stats
2. **About** - Bio and skills
3. **Services** - What you offer
4. **Portfolio** - Your work with filters
5. **Testimonials** - Client reviews
6. **Contact** - Form and info
7. **Footer** - Links and newsletter

## 🌗 Dark Mode

Click the moon/sun icon in the navigation to toggle between light and dark themes. The preference is saved automatically.

## 💡 Tips

- Use high-quality images (1920x1080+)
- Keep videos under 50MB for web
- Name files descriptively
- Test on mobile devices
- Update the typing phrases in `script.js`

## 🛠️ Tech Stack

- **React 18** + **Vite 5**
- **styles.css** - All original styles preserved
- **Font Awesome 6.5** + **Josefin Sans**

## 📂 Project Structure

```
src/
├── components/     # Navbar, Hero, About, Portfolio, etc.
├── data/           # portfolioData.js, siteData.js
├── App.jsx
└── main.jsx
public/
└── portfolio/      # Your images & videos
```

## 🚀 Deployment

```bash
npm run build
```

Then deploy the `dist/` folder to:
- Vercel, Netlify, GitHub Pages, or any static host

---

**Slam Ruff Portfolio** | Built with style 🎨
