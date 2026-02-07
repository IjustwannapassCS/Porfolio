# Carlos Miguel V. Bautista - Portfolio Website

A modern, dark-themed personal portfolio website with vibrant neon accents, featuring development work, DJ services, music production, and creative skills.

## 🎨 Theme

- **Background**: Pure black (#000000)
- **Text**: Pure white (#ffffff)
- **Accent Colors**: Vibrant neon palette
  - Green (#06b6d4) - Development projects
  - Purple/Violet (#d946ef) - Primary buttons, your name
  - Pink (#ec4899) - DJ tagline, contact section
  - Blue (#8b5cf6) - Audio tools, production section
  - Orange (#f97316) - DJ icon, services, stats
  - Emerald (#10b981) - Footer links, some elements

## ✨ Features

- ✅ Dark theme with pure black background
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth scroll navigation
- ✅ Animated sections with floating elements
- ✅ Neon color accents throughout
- ✅ Interactive hover effects
- ✅ DJ Press Kit with vibrant animations
- ✅ Music Production portfolio with audio player UI
- ✅ Creative skills displayed as tool badges
- ✅ Contact form with validation
- ✅ Social media integration (Instagram, LinkedIn, GitHub)

## 🚀 Quick Start

### Prerequisites

Make sure you have one of the following:
- **Node.js** (version 18 or higher) - https://nodejs.org/
- **Bun** (recommended - faster) - https://bun.sh/
- **npm** (also works)

### Installation

1. **Navigate to project folder**
   ```bash
   cd D:\WEBSITES\portfolio
   ```

2. **Install dependencies**
   ```bash
   # Using Bun (recommended, faster)
   bun install

   # OR using npm
   npm install
   ```

3. **Run development server**
   ```bash
   # With Bun
   bun run dev

   # OR with npm
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css          # Dark theme styling (black background, white text)
│   │   ├── layout.tsx           # Main layout (dark mode forced)
│   │   └── page.tsx             # Home page with all sections
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts  # Contact form API endpoint
│   ├── components/
│   │   ├── layout/          # Header, Footer
│   │   ├── sections/         # All page sections
│   │   ├── portfolio/         # Animated wrapper
│   │   └── ui/             # shadcn/ui components
│   ├── hooks/               # Custom React hooks
│   └── lib/                # Utilities
├── public/
│   └── images/              # Profile, resume, DJ, production photos
├── package.json               # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
└── tailwind.config.ts         # Tailwind CSS configuration
```

## 📦 Available Scripts

```bash
bun run dev       # Start development server (port 3000)
bun run build     # Create production build
bun run start     # Start production server
bun run lint      # Run ESLint
```

## 🎨 Color Palette Reference

| Section | Primary Color | Hex Code | Usage |
|---------|---------------|-----------|-------|
| Development | Green | #06b6d4 | Project cards, badges |
| Primary/Name | Purple | #d946ef | Your name, logo, buttons |
| DJ/Accent | Pink | #ec4899 | Tagline, social links, highlights |
| Audio/Production | Blue | #8b5cf6 | Service cards, badges |
| DJ/Services/Stats | Orange | #f97316 | DJ icon, service cards, stats |
| Footer/Links | Emerald | #10b981 | Footer heading, links |

**Background**: #000000 (pure black)
**Text**: #ffffff (pure white)

## 🔧 Customization

### Update Profile Information

Edit: `src/components/sections/HeroSection.tsx`
- Name, description, stats

### Update Projects

Edit: `src/components/sections/DevelopmentSection.tsx`
- Add your actual projects with links

### Update DJ Information

Edit: `src/components/sections/DJSection.tsx`
- Bio, genres, venues, services

### Update Music Production

Edit: `src/components/sections/ProductionSection.tsx`
- Tracks, services

### Update Skills

Edit: `src/components/sections/CreativeSkillsSection.tsx`
- Add/remove skills as needed

### Update Contact Information

Edit: `src/components/sections/ContactSection.tsx`
- Email, social links

### Update Footer

Edit: `src/components/layout/Footer.tsx`
- Social links, branding

### Update Assets

Replace files in `public/images/`:
- `profile.jpg` - Your profile photo
- `resume.pdf` - Your resume
- `dj-performance.jpg` - DJ photo
- `production.jpg` - Production/studio photo

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill the process using port 3000
# Windows:
taskkill /F /IM node.exe

# Mac/Linux:
kill -9 $(lsof -ti:3000 -tTCP)

# Then run again:
bun run dev
```

### Clear Cache and Reinstall

```bash
# Windows
rmdir /s /q node_modules
rmdir /s /q .next
del package-lock.json

# Mac/Linux
rm -rf node_modules
rm -rf .next
rm package-lock.json

# Reinstall
bun install
bun run dev
```

### Common Issues

**"bun command not found"**
- Make sure Bun is in your PATH
- Restart your terminal/command prompt
- Use full path to bun if needed: `C:\Program Files\bun\bun.exe run dev`

**"ENOENT: no such file or directory"**
- Make sure you're in the correct directory
- Check that all files were extracted from the zip

**White page / errors**
- Clear browser cache (Ctrl+Shift+Delete)
- Make sure dependencies are installed
- Check terminal for errors

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 🎯 Deployment

This project is optimized for:

- **Vercel** (recommended)
  ```bash
  npm install -g vercel
  vercel
  ```

- **Netlify**
  ```bash
  npm install -g netlify-cli
  netlify deploy --prod
  ```

- **Node.js servers** (Heroku, Railway, Render, etc.)

## 📄 License

This is a personal portfolio website by Carlos Miguel V. Bautista. All rights reserved.

## 👤 Support

For questions or issues:
- Check the error messages in your terminal
- Ensure you have Node.js 18+ installed
- Verify all dependencies are installed
- Make sure no other process is using port 3000

---

Built with ❤️ using Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui
