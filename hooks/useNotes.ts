'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const STORAGE_KEY = 'calendar_notes';

function getNotesKey(year: number, month: number): string {
  const m = String(month + 1).padStart(2, '0');
  return `${year}-${m}`;
}

function loadAllNotes(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Record<string, string>;
  } catch {
    // corrupted data — start fresh
  }
  return {};
}

function saveAllNotes(notes: Record<string, string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // storage full — silently fail
  }
}

export function useNotes(year: number, month: number) {
  const key = getNotesKey(year, month);
  const [note, setNoteState] = useState('');
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load note when month changes
  useEffect(() => {
    const allNotes = loadAllNotes();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNoteState(allNotes[key] ?? '');
    setSaved(false);
  }, [key]);

  const setNote = useCallback(
    (value: string) => {
      setNoteState(value);
      setSaved(false);

      if (timerRef.current) clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        const allNotes = loadAllNotes();
        if (value.trim()) {
          allNotes[key] = value;
        } else {
          delete allNotes[key];
        }
        saveAllNotes(allNotes);
        setSaved(true);

        // Hide "Saved" after 1.5s
        setTimeout(() => setSaved(false), 1500);
      }, 300);
    },
    [key],
  );

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { note, setNote, saved };
}
