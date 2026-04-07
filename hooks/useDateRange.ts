'use client';

import { useState, useCallback } from 'react';
import { isSameDay } from '@/lib/calendarUtils';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });

  const handleDayClick = useCallback((date: Date) => {
    setRange((prev) => {
      // If clicking the start date → reset
      if (prev.start && isSameDay(prev.start, date)) {
        return { start: null, end: null };
      }
      // If clicking the end date → reset
      if (prev.end && isSameDay(prev.end, date)) {
        return { start: prev.start, end: null };
      }

      // No start yet → set start
      if (!prev.start) {
        return { start: date, end: null };
      }

      // Start exists, no end → set end (swap if needed)
      if (!prev.end) {
        if (date.getTime() < prev.start.getTime()) {
          return { start: date, end: prev.start };
        }
        return { start: prev.start, end: date };
      }

      // Both exist → start new selection
      return { start: date, end: null };
    });
  }, []);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
  }, []);

  return {
    range,
    handleDayClick,
    clearRange,
  };
}
