'use client';

import { useState, useEffect } from 'react';
import { useCalendar } from '@/hooks/useCalendar';
import { useDateRange } from '@/hooks/useDateRange';
import { useNotes } from '@/hooks/useNotes';

import RingBinder from '@/components/ui/RingBinder';
import HeroImage from '@/components/Calendar/HeroImage';
import MonthNav from '@/components/Calendar/MonthNav';
import MonthGrid from '@/components/Calendar/MonthGrid';
import NotesPanel from '@/components/Notes/NotesPanel';

export default function CalendarShell() {
  const { year, month, prevMonth, nextMonth } = useCalendar();
  const { range, handleDayClick } = useDateRange();
  const { note, setNote, saved } = useNotes(year, month);

  // Transition state for month change animation
  const [transitioning, setTransitioning] = useState(false);
  const [displayMonth, setDisplayMonth] = useState(month);
  const [displayYear, setDisplayYear] = useState(year);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTransitioning(true);
    const timer = setTimeout(() => {
      setDisplayMonth(month);
      setDisplayYear(year);
      setTransitioning(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [month, year]);

  return (
    <div className="calendar-shell">
      <RingBinder />

      <HeroImage month={displayMonth} year={displayYear} />

      <MonthNav
        year={displayYear}
        month={displayMonth}
        onPrev={prevMonth}
        onNext={nextMonth}
      />

      <div className={`calendar-shell__body ${transitioning ? 'calendar-shell__body--transitioning' : ''}`}>
        <div className="calendar-shell__notes">
          <NotesPanel
            year={displayYear}
            month={displayMonth}
            note={note}
            onNoteChange={setNote}
            saved={saved}
          />
        </div>
        <div className="calendar-shell__grid">
          <MonthGrid
            year={displayYear}
            month={displayMonth}
            range={range}
            onDayClick={handleDayClick}
          />
        </div>
      </div>
    </div>
  );
}
