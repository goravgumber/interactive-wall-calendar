# 🗓️ Interactive Wall Calendar

A premium, production-grade interactive wall calendar built with Next.js, TypeScript, and Tailwind CSS.

![Wall Calendar](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

- **Beautiful Hero Images** — Curated gradient backgrounds that change with each month
- **Date Range Selection** — Click to select start/end dates with visual highlighting across months
- **Monthly Notes** — Lined-paper textarea with auto-save to localStorage
- **Responsive Design** — Desktop side-by-side layout, mobile stacked
- **Ring Binder Detail** — Decorative metallic spiral rings for that physical calendar feel
- **Smooth Animations** — Page-flip transitions on month navigation
- **Keyboard Accessible** — Full keyboard navigation with focus indicators
- **Print Styles** — Clean print layout for physical copies

## 🚀 Live Demo

👉 **[View Live Demo](https://your-project.vercel.app)** _(deploy to Vercel to get your URL)_

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the calendar.

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Entry point → CalendarShell
│   └── globals.css         # Complete design system
├── components/
│   ├── Calendar/
│   │   ├── CalendarShell.tsx   # Main calendar frame
│   │   ├── HeroImage.tsx       # Hero gradient panel
│   │   ├── MonthGrid.tsx       # Date grid
│   │   ├── MonthNav.tsx        # Navigation arrows
│   │   └── DayCell.tsx         # Individual day button
│   ├── Notes/
│   │   └── NotesPanel.tsx      # Lined-paper notes
│   └── ui/
│       └── RingBinder.tsx      # Decorative spiral binding
├── hooks/
│   ├── useCalendar.ts      # Month/year navigation
│   ├── useDateRange.ts     # Date range selection
│   └── useNotes.ts         # localStorage persistence
├── lib/
│   └── calendarUtils.ts    # Date utility functions
├── vercel.json
├── next.config.js
└── package.json
```

## 🎨 Design

- **Fonts**: Cormorant Garamond (display) + DM Sans (body)
- **Colors**: Warm parchment (#F5F0E8), Deep navy (#1A1A2E), Coral accent (#E8634A)
- **No external UI libraries** — everything built from scratch

## 🚢 Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Framework: Next.js (auto-detected)
4. Click Deploy — done!

## 📄 License

MIT
