# Carlos Miguel V. Bautista - Personal Portfolio

A modern, high-performance dark-themed personal portfolio website showcasing development work, DJ services, music production, and creative skills.

## 🚀 Features

- **Dark Theme by Default**: Premium dark mode aesthetic with optimized color contrast
- **Fully Responsive**: Mobile-first design that works seamlessly on all devices
- **Smooth Animations**: Framer Motion powered scroll animations
- **Fast Loading**: Optimized with Next.js 16 and modern React practices
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Accessible**: WCAG AA compliant with keyboard navigation support

## 📱 Sections

1. **Hero Section**: Personal introduction with profile photo and call-to-action buttons
2. **Tools & Technologies**: Categorized display of development, design, audio, DJ gear, and productivity tools
3. **Programming Portfolio**: Grid-based showcase of web development projects
4. **DJ Press Kit**: Complete DJ services including bio, performance highlights, genres, and venues
5. **Music Production**: Audio player showcase with links to full portfolio
6. **Creative Skills**: Visual skill bars and competency cards
7. **Contact Form**: Functional contact form with validation
8. **Social Links**: Integrated social media connections (Instagram, LinkedIn, GitHub)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: Native React hooks + API routes

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-project
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Run development server**
   ```bash
   bun run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - Or use the Preview Panel in your development environment

## 📁 Project Structure

```
my-project/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts          # Contact form API endpoint
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout with dark mode
│   │   └── page.tsx                 # Main page with all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx           # Navigation header
│   │   │   └── Footer.tsx           # Footer component
│   │   ├── portfolio/
│   │   │   └── AnimatedSection.tsx  # Animation wrapper
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx      # Hero/intro section
│   │   │   ├── ToolsSection.tsx     # Tools & technologies
│   │   │   ├── DevelopmentSection.tsx  # Programming portfolio
│   │   │   ├── DJSection.tsx        # DJ press kit
│   │   │   ├── ProductionSection.tsx   # Music production
│   │   │   ├── CreativeSkillsSection.tsx # Skills overview
│   │   │   └── ContactSection.tsx   # Contact form
│   │   └── ui/                      # shadcn/ui components
│   ├── hooks/
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   └── lib/
│       ├── db.ts
│       └── utils.ts
├── public/
│   └── images/
│       ├── profile.jpg              # Profile photo
│       ├── dj-performance.jpg       # DJ performance image
│       ├── production.jpg           # Production studio image
│       └── resume.pdf               # Resume PDF
└── package.json
```

## 🎨 Customization

### Updating Profile Information

Edit `src/components/sections/HeroSection.tsx` to update your personal description.

### Updating Tools & Skills

Modify the data arrays in:
- `src/components/sections/ToolsSection.tsx` - Tools and technologies
- `src/components/sections/CreativeSkillsSection.tsx` - Skill levels

### Updating Portfolio Projects

Edit the `projects` array in `src/components/sections/DevelopmentSection.tsx`

### Updating DJ Information

Modify the `djInfo` object in `src/components/sections/DJSection.tsx`

### Updating Music Tracks

Edit the `tracks` array in `src/components/sections/ProductionSection.tsx`

### Updating Contact Details

Edit contact information in `src/components/sections/ContactSection.tsx`

### Updating Social Links

Update social media URLs in:
- `src/components/sections/ContactSection.tsx`
- `src/components/layout/Footer.tsx`

## 🖼️ Assets

All images should be placed in the `public/images/` directory:

- `profile.jpg` - Your profile photo (recommended: 400x400px)
- `dj-performance.jpg` - DJ performance photo (recommended: 1200x800px)
- `production.jpg` - Production studio photo (recommended: 1200x800px)
- `resume.pdf` - Your resume PDF

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

This project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Railway

## 📝 Environment Variables

Currently, no environment variables are required. The contact form API logs submissions to the console.

For production, you may want to add:
- Email service API keys (e.g., SendGrid, Resend)
- Database connection strings (if adding database storage)
- Analytics tracking IDs

## 🔧 Available Scripts

```bash
bun run dev          # Start development server
bun run build        # Build for production
bun run start        # Start production server
bun run lint         # Run ESLint
```

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is personal property of Carlos Miguel V. Bautista.

## 🤝 Support

For questions or collaboration opportunities:
- Email: carlos@bautista.dev
- Instagram: https://www.instagram.com/kojic_san/
- LinkedIn: https://linkedin.com/in/carlosbautista

---

Built with ❤️ using Next.js 16, TypeScript, and Tailwind CSS
