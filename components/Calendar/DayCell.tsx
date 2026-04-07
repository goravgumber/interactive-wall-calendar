'use client';

export type DayCellState = 'default' | 'today' | 'rangeStart' | 'rangeEnd' | 'inRange' | 'ghost';

interface DayCellProps {
  date: Date;
  dayNumber: number;
  state: DayCellState;
  isToday: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  isGhost: boolean;
  onClick: (date: Date) => void;
  // removed unused rangeStart/rangeEnd
}

export default function DayCell({
  date,
  dayNumber,
  isToday,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isGhost,
  onClick,
}: DayCellProps) {
  const classNames = ['day-cell'];

  if (isGhost) classNames.push('day-cell--ghost');
  if (isToday && !isGhost) classNames.push('day-cell--today');
  if (isRangeStart) classNames.push('day-cell--range-start');
  if (isRangeEnd) classNames.push('day-cell--range-end');
  if (isInRange && !isRangeStart && !isRangeEnd) classNames.push('day-cell--in-range');

  // Build aria label
  let ariaLabel = `${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`;
  if (isRangeStart) ariaLabel += ', range start';
  if (isRangeEnd) ariaLabel += ', range end';
  if (isInRange && !isRangeStart && !isRangeEnd) ariaLabel += ', in selected range';

  return (
    <button
      className={classNames.join(' ')}
      onClick={() => onClick(date)}
      aria-label={ariaLabel}
      tabIndex={isGhost ? -1 : 0}
      type="button"
      disabled={isGhost}
    >
      <span className="day-cell__number">{dayNumber}</span>
      {isToday && !isGhost && <span className="day-cell__today-dot" aria-hidden="true" />}
    </button>
  );
}
