# Jeremy's Portfolio

A modern, responsive portfolio website showcasing my work as a Backend Engineer and Full-Stack Developer.

## About

Content (projects, experience, education, skills, certificates) lives in `src/data/`; the resume summary is in `src/components/AboutHero.tsx`.

## Features

- **Responsive Design**: Optimized for all devices and screen sizes
- **Interactive Projects Carousel**: Auto-rotating showcase with manual navigation
- **Project Detail Pages**: Comprehensive project information with multi-image galleries
- **Skills & Experience**: Detailed breakdown of technical skills and professional experience
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Smooth Animations**: Powered by Framer Motion for engaging user experience

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Turbopack

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/renhotsai/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Available Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
npm test         # Run Vitest
```

## Project Structure

```
src/
├── app/
│   ├── about/           # About, experience, education, skills, certificates, pipeline
│   ├── ai/              # AI Lab
│   ├── api/contact/     # Contact form endpoint (Resend)
│   ├── projects/        # Projects showcase and detail pages
│   └── contact/         # Contact page
├── components/          # Shared components (ui/ = shadcn/ui)
├── data/                # Content: projects, experiences, skills, ...
└── lib/                 # Utilities, logger, email templates
```

## Key Features Implementation

### Auto-Rotating Projects Carousel
- 4-second interval auto-rotation
- Manual navigation support
- Focus preservation with URL parameters
- Smooth animations and transitions

### Project Detail Pages
- Dynamic routing with `[projectId]`
- Multi-image carousel support
- Comprehensive project information
- Technical stack breakdown
- Challenges and learnings sections

### Skills Organization
- Categorized by technology type
- Visual badge system
- Professional experience mapping
- Education timeline integration

## Contact

- **Website**: [jeremy-tsai.site](https://jeremy-tsai.site)
- **GitHub**: [renhotsai](https://github.com/renhotsai)

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and modern web technologies.