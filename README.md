# Jins Joseph — Developer & AI/ML Portfolio

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Features

- **Dark & Light Themes**: Deep black/charcoal default dark mode with subtle purple/blue gradient accents and glassmorphism cards, plus a persisted light/dark toggle.
- **Responsive Navigation**: Sticky navbar with section spy, smooth scrolling, and a mobile navigation drawer.
- **Centralized Editable Data**: All personal details, skills, projects, education, certifications, internships, workshops, and achievements live in `src/data/portfolioData.ts`.
- **Automatic Empty-Section Hiding**: Empty arrays for `experience`, `workshops`, or `achievements` stay hidden until populated.
- **Interactive Resume Modal & Printable CV**: Clicking **Download Resume** opens a clean printable CV preview (or downloads `public/resume.pdf` once configured).
- **Documented `mailto:` Contact Form**: Validates inputs and launches a pre-filled email draft to `jinsjosephkunnummel000@gmail.com` until a backend endpoint is connected.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Customizing Content

Edit `src/data/portfolioData.ts`:
- Add a profile photo by placing an image at `public/profile.jpg` and setting `profileImageUrl: '/profile.jpg'`.
- Add a downloadable PDF resume by placing it at `public/resume.pdf` and setting `resumePdfUrl: '/resume.pdf'`.
- Update academic years, coursework, project GitHub/live demo URLs, skills, or experience entries directly in `portfolioData.ts`.
