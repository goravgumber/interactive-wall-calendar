/**
 * Calendar utility functions — no external date library needed.
 */

/** Returns the number of days in a given month (0-indexed month). */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Returns the weekday offset for the first day of the month.
 * 0 = Monday, 6 = Sunday (ISO week).
 */
export function getFirstDayOffset(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  // Convert Sunday=0..Saturday=6 → Monday=0..Sunday=6
  return day === 0 ? 6 : day - 1;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Returns e.g. "April 2025" */
export function formatMonthYear(year: number, month: number): string {
  return `${MONTH_NAMES[month]} ${year}`;
}

/** Returns the short month name, e.g. "Apr" */
export function getMonthName(month: number): string {
  return MONTH_NAMES[month];
}

/** Returns true if two dates represent the same calendar day. */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Returns true if `date` falls within [start, end] inclusive. */
export function isInRange(
  date: Date,
  start: Date | null,
  end: Date | null,
): boolean {
  if (!start || !end) return false;
  const t = date.getTime();
  const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  return t >= s && t <= e;
}

/** Returns true if the date is today. */
export function isToday(date: Date): boolean {
  return isSameDay(date, new Date());
}

/** Weekday header labels starting from Monday. */
export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
