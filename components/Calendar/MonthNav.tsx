'use client';

import { formatMonthYear } from '@/lib/calendarUtils';

interface MonthNavProps {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function MonthNav({ year, month, onPrev, onNext }: MonthNavProps) {
  return (
    <nav className="month-nav" aria-label="Month navigation">
      <button
        className="month-nav__btn"
        onClick={onPrev}
        aria-label="Previous month"
        type="button"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M12.5 15L7.5 10L12.5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <span className="month-nav__label">
        {formatMonthYear(year, month)}
      </span>

      <button
        className="month-nav__btn"
        onClick={onNext}
        aria-label="Next month"
        type="button"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M7.5 5L12.5 10L7.5 15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </nav>
  );
}
