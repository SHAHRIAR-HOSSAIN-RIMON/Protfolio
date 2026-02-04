# 3D Animated Portfolio - Full Stack Developer

A stunning, modern portfolio website featuring 3D animations, smooth transitions, and a focus on backend development showcase.

## ✨ Features

- 🎨 3D animated hero section with Three.js
- 🎭 Smooth page transitions with Framer Motion
- 📱 Fully responsive design
- 🚀 Fast performance with Vite
- 💼 Project showcase with detailed tech stacks
- 📧 Contact form with EmailJS integration
- 🎯 Skills visualization with animated progress bars
- ⚡ Modern tech stack optimized for speed

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **3D Graphics:** Three.js + React Three Fiber
- **Animations:** Framer Motion
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Form Handling:** EmailJS

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js (v18 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Clone or Create Project

If you have the files, navigate to the portfolio directory:
```bash
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure EmailJS (Optional)

To enable the contact form:

1. Go to [EmailJS](https://www.emailjs.com/)
2. Create a free account
3. Create an email service
4. Create an email template
5. Get your Service ID, Template ID, and Public Key
6. Update `src/components/Contact.jsx`:

```javascript
await emailjs.sendForm(
  'YOUR_SERVICE_ID',    // Replace
  'YOUR_TEMPLATE_ID',   // Replace
  formRef.current,
  'YOUR_PUBLIC_KEY'     // Replace
)
```

### 4. Customize Content

Update the following files with your information:

#### `src/components/Hero3D.jsx`
- Change "Your Name" to your actual name
- Update the typewriter phrases
- Modify the description

#### `src/components/About.jsx`
- Update statistics (years of experience, projects, etc.)
- Modify the about text
- Add your resume link

#### `src/components/Skills.jsx`
- Update skill levels to match your expertise
- Add/remove technologies
- Modify skill categories

#### `src/components/Projects.jsx`
- Replace with your actual projects
- Update GitHub and live demo links
- Modify tech stacks and descriptions

#### `src/components/Contact.jsx`
- Update email, phone, and social links
- Modify contact information

#### `src/components/Navigation.jsx`
- Update the logo/name

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

### 6. Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Hero3D.jsx        # 3D animated hero section
│   │   ├── Navigation.jsx    # Top navigation bar
│   │   ├── About.jsx         # About section
│   │   ├── Skills.jsx        # Skills showcase
│   │   ├── Projects.jsx      # Project portfolio
│   │   └── Contact.jsx       # Contact form
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML template
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
└── postcss.config.js         # PostCSS configuration
```

## 🎨 Customization Tips

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#00ff88',    // Change this
      secondary: '#0066ff',   // Change this
      dark: '#0a0a0a',       // Change this
    }
  }
}
```

### 3D Objects
Modify `src/components/Hero3D.jsx` to change 3D shapes:
- Adjust geometry parameters
- Change materials and colors
- Add new 3D objects from `@react-three/drei`

### Animations
Update Framer Motion variants in any component:
- Adjust `initial`, `animate`, `whileHover` props
- Modify `transition` durations
- Add custom animation sequences

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy (automatic build settings for Vite)

### Netlify
1. Build the project: `npm run build`
2. Drag & drop the `dist` folder to [Netlify](https://netlify.com)

### GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📝 Next Steps

1. ✅ Customize all content with your information
2. ✅ Add your actual projects with screenshots
3. ✅ Set up EmailJS for contact form
4. ✅ Add your resume PDF to `/public`
5. ✅ Update meta tags in `index.html` for SEO
6. ✅ Test on mobile devices
7. ✅ Deploy to production

## 🐛 Common Issues

### Three.js not rendering
- Check browser console for WebGL support
- Ensure GPU acceleration is enabled

### Contact form not working
- Verify EmailJS credentials
- Check network tab for API errors
- Ensure EmailJS template variables match form names

### Build errors
- Delete `node_modules` and run `npm install` again
- Clear Vite cache: `rm -rf node_modules/.vite`

## 📄 License

Free to use for personal and commercial projects.

## 🙏 Credits

- Three.js for 3D graphics
- React Three Fiber for React integration
- Framer Motion for animations
- Tailwind CSS for styling

---

**Made with ❤️ and lots of ☕**
