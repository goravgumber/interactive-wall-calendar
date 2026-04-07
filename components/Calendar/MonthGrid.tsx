'use client';

import { getDaysInMonth, getFirstDayOffset, isToday, isSameDay, isInRange, WEEKDAYS } from '@/lib/calendarUtils';
import DayCell from './DayCell';
import type { DateRange } from '@/hooks/useDateRange';

interface MonthGridProps {
  year: number;
  month: number;
  range: DateRange;
  onDayClick: (date: Date) => void;
}

export default function MonthGrid({ year, month, range, onDayClick }: MonthGridProps) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOffset = getFirstDayOffset(year, month);

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  const ghostDaysBefore: { date: Date; day: number }[] = [];
  for (let i = firstDayOffset - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    ghostDaysBefore.push({
      date: new Date(prevYear, prevMonth, day),
      day,
    });
  }

  // Current month days
  const currentDays: { date: Date; day: number }[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    currentDays.push({
      date: new Date(year, month, d),
      day: d,
    });
  }

  // Next month ghost days (fill to complete the last row)
  const totalCells = ghostDaysBefore.length + currentDays.length;
  const nextMonthGhostCount = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;

  const ghostDaysAfter: { date: Date; day: number }[] = [];
  for (let d = 1; d <= nextMonthGhostCount; d++) {
    ghostDaysAfter.push({
      date: new Date(nextYear, nextMonth, d),
      day: d,
    });
  }

  // Selected range label for accessibility
  let rangeLabel = '';
  if (range.start && range.end) {
    rangeLabel = `Selected from ${range.start.toLocaleDateString()} to ${range.end.toLocaleDateString()}`;
  } else if (range.start) {
    rangeLabel = `Range start: ${range.start.toLocaleDateString()}. Click another day to set range end.`;
  }

  return (
    <div className="month-grid" role="grid" aria-label={rangeLabel || 'Calendar grid'}>
      {/* Weekday headers */}
      <div className="month-grid__header" role="row">
        {WEEKDAYS.map((day) => (
          <div key={day} className="month-grid__weekday" role="columnheader">
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="month-grid__body" role="rowgroup">
        {/* Ghost days before */}
        {ghostDaysBefore.map(({ date, day }) => (
          <DayCell
            key={`ghost-prev-${day}`}
            date={date}
            dayNumber={day}
            state="ghost"
            isToday={false}
            isRangeStart={false}
            isRangeEnd={false}
            isInRange={false}
            isGhost={true}
            onClick={onDayClick}
          />
        ))}

        {/* Current month days */}
        {currentDays.map(({ date, day }) => {
          const today = isToday(date);
          const rangeStart = range.start ? isSameDay(date, range.start) : false;
          const rangeEnd = range.end ? isSameDay(date, range.end) : false;
          const inRange = isInRange(date, range.start, range.end) && !rangeStart && !rangeEnd;

          return (
            <DayCell
              key={`day-${day}`}
              date={date}
              dayNumber={day}
              state={rangeStart ? 'rangeStart' : rangeEnd ? 'rangeEnd' : inRange ? 'inRange' : today ? 'today' : 'default'}
              isToday={today}
              isRangeStart={rangeStart}
              isRangeEnd={rangeEnd}
              isInRange={inRange || rangeStart || rangeEnd}
              isGhost={false}
              onClick={onDayClick}
            />
          );
        })}

        {/* Ghost days after */}
        {ghostDaysAfter.map(({ date, day }) => (
          <DayCell
            key={`ghost-next-${day}`}
            date={date}
            dayNumber={day}
            state="ghost"
            isToday={false}
            isRangeStart={false}
            isRangeEnd={false}
            isInRange={false}
            isGhost={true}
            onClick={onDayClick}
          />
        ))}
      </div>
    </div>
  );
}
