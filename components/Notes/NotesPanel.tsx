'use client';

import { formatMonthYear } from '@/lib/calendarUtils';

interface NotesPanelProps {
  year: number;
  month: number;
  note: string;
  onNoteChange: (value: string) => void;
  saved: boolean;
}

const MAX_CHARS = 2000;

export default function NotesPanel({ year, month, note, onNoteChange, saved }: NotesPanelProps) {
  const placeholder = `Notes for ${formatMonthYear(year, month)}…`;

  return (
    <div className="notes-panel">
      <div className="notes-panel__header">
        <span className="notes-panel__title">Notes</span>
        <span className={`notes-panel__saved ${saved ? 'notes-panel__saved--visible' : ''}`}>
          Saved ✓
        </span>
      </div>
      <div className="notes-panel__paper">
        <textarea
          className="notes-panel__textarea"
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder={placeholder}
          maxLength={MAX_CHARS}
          aria-label={placeholder}
        />
      </div>
      <div className="notes-panel__footer">
        <span className="notes-panel__count">
          {note.length} / {MAX_CHARS}
        </span>
      </div>
    </div>
  );
}
