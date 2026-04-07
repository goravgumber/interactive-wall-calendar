'use client';

import { useState, useCallback } from 'react';

export interface CalendarState {
  year: number;
  month: number; // 0-indexed
}

export function useCalendar() {
  const now = new Date();
  const [state, setState] = useState<CalendarState>({
    year: now.getFullYear(),
    month: now.getMonth(),
  });

  const prevMonth = useCallback(() => {
    setState((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { ...prev, month: prev.month - 1 };
    });
  }, []);

  const nextMonth = useCallback(() => {
    setState((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { ...prev, month: prev.month + 1 };
    });
  }, []);

  return {
    year: state.year,
    month: state.month,
    prevMonth,
    nextMonth,
  };
}
