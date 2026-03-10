import { useState, useEffect, useCallback, useRef } from 'react';
import type { Note, NoteColor } from '../types';

const STORAGE_KEY = 'sticky-notes-data';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function loadNotes(): Note[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load notes:', e);
  }
  return [];
}

function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error('Failed to save notes:', e);
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const maxZRef = useRef(
    notes.length > 0 ? Math.max(...notes.map((n) => n.zIndex)) : 0
  );

  // Auto-save whenever notes change
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((color: NoteColor = 'yellow') => {
    const offsetX = Math.random() * 200 + 80;
    const offsetY = Math.random() * 200 + 100;
    maxZRef.current += 1;

    const newNote: Note = {
      id: generateId(),
      text: '',
      color,
      x: offsetX,
      y: offsetY,
      zIndex: maxZRef.current,
      width: 240,
      height: 200,
      createdAt: Date.now(),
    };

    setNotes((prev) => [...prev, newNote]);
    return newNote.id;
  }, []);

  const updateNote = useCallback((id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  const bringToFront = useCallback((id: string) => {
    maxZRef.current += 1;
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, zIndex: maxZRef.current } : note
      )
    );
  }, []);

  const clearAll = useCallback(() => {
    setNotes([]);
    maxZRef.current = 0;
  }, []);

  return { notes, addNote, updateNote, deleteNote, bringToFront, clearAll };
}
