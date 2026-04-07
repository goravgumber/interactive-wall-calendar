'use client';

import { getMonthName } from '@/lib/calendarUtils';

/**
 * Curated gradient palettes per month — each is a distinct, beautiful
 * color combination inspired by the season.
 */
const MONTH_GRADIENTS: string[] = [
  /* Jan  */ 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  /* Feb  */ 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  /* Mar  */ 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  /* Apr  */ 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  /* May  */ 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  /* Jun  */ 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  /* Jul  */ 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
  /* Aug  */ 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  /* Sep  */ 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
  /* Oct  */ 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
  /* Nov  */ 'linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)',
  /* Dec  */ 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
];

interface HeroImageProps {
  month: number;
  year: number;
}

export default function HeroImage({ month, year }: HeroImageProps) {
  return (
    <div className="hero-image" role="img" aria-label={`${getMonthName(month)} ${year}`}>
      {/* Gradient background */}
      <div
        className="hero-image__bg"
        style={{ background: MONTH_GRADIENTS[month] }}
      />

      {/* Decorative shapes */}
      <div className="hero-image__shape hero-image__shape--1" />
      <div className="hero-image__shape hero-image__shape--2" />
      <div className="hero-image__shape hero-image__shape--3" />

      {/* Dark scrim for text readability */}
      <div className="hero-image__scrim" />

      {/* Month + Year text */}
      <div className="hero-image__text">
        <h1 className="hero-image__month">{getMonthName(month)}</h1>
        <p className="hero-image__year">{year}</p>
      </div>
    </div>
  );
}
