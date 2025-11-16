# Premier Contracting Company Website

A modern, full-featured website for a contracting company built with React and Vite.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Scroll Navigation**: Jump links that smoothly scroll to different sections
- **Modern UI/UX**: Beautiful, professional design with smooth animations
- **Multiple Sections**:
  - Hero section with call-to-action
  - Services showcase
  - About section with company information
  - Projects portfolio
  - Contact form
  - Footer with quick links

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This will start the development server, typically at `http://localhost:5173`

### Build

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  ├── components/
  │   ├── Header.jsx       # Navigation header with jump links
  │   ├── Hero.jsx         # Hero section
  │   ├── Services.jsx     # Services section
  │   ├── About.jsx         # About section
  │   ├── Projects.jsx    # Projects portfolio
  │   ├── Contact.jsx     # Contact form
  │   └── Footer.jsx      # Footer component
  ├── App.jsx             # Main app component
  ├── App.css             # App styles
  ├── main.jsx            # Entry point
  └── index.css           # Global styles
```

## Technologies Used

- React 18
- Vite
- CSS3 (with CSS Variables)
- Modern JavaScript (ES6+)

## Customization

You can easily customize:
- Colors in `src/index.css` (CSS variables)
- Content in each component file
- Images (replace placeholder divs with actual images)
- Styling in individual component CSS files

