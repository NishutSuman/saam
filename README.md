# SAAM - SSVM Alumni Association of Mangalpur

Official website of SSVM Alumni Association of Mangalpur (SAAM).

## Tech Stack

- **React 19** - UI Framework
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **React Icons** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── EventCard.jsx
│   ├── ScrollToTop.jsx
│   └── FloatingButtons.jsx
├── pages/            # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Events.jsx
│   ├── EventDetail.jsx
│   ├── Gallery.jsx
│   ├── Members.jsx
│   ├── OfficeBearers.jsx
│   └── Contact.jsx
├── config/           # Configuration files
│   └── siteConfig.js # ⭐ CHANGE NAME/LOGO HERE
├── data/             # Static data
│   ├── events.js
│   ├── gallery.js
│   ├── members.js
│   └── officeBearers.js
├── hooks/            # Custom hooks
│   └── useTheme.jsx
└── assets/           # Static assets
```

## Changing Organization Name & Logo

If the organization name or logo changes, simply update one file:

**`src/config/siteConfig.js`**

```javascript
export const siteConfig = {
  name: "Your New Association Name",
  shortName: "YOUR_SHORT_NAME",
  logo: "/your-logo.png",
  // ... other settings
};
```

All components automatically use these values.

## Features

- Modern, elegant design
- Light/Dark theme toggle
- Fully responsive
- 8 complete pages
- Image gallery with lightbox
- Event filtering & search
- Member directory with search
- Contact form
- Social media integration

## Adding Your Logo

1. Place your logo file in the `public/` folder
2. Update the `logo` path in `src/config/siteConfig.js`
3. Update the favicon in `index.html` if needed

## Customizing Content

- **Events**: Edit `src/data/events.js`
- **Gallery**: Edit `src/data/gallery.js`
- **Members**: Edit `src/data/members.js`
- **Office Bearers**: Edit `src/data/officeBearers.js`
- **Contact Info**: Edit `src/config/siteConfig.js`

## Deployment

The site can be deployed to any static hosting:

- **Vercel**: `npm run build` then deploy `dist/`
- **Netlify**: Connect repo, build command: `npm run build`
- **GitHub Pages**: Use `gh-pages` package

## License

MIT
