import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import StickyNote from './components/StickyNote';
import { NOTE_COLORS, COLOR_MAP } from './types';
import type { NoteColor } from './types';

export default function App() {
  const { notes, addNote, updateNote, deleteNote, bringToFront, clearAll } =
    useNotes();
  const [showNewNoteColors, setShowNewNoteColors] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleAddNote = (color: NoteColor = 'blue') => {
    addNote(color);
    setShowNewNoteColors(false);
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* ===== TOOLBAR ===== */}
      <div className="glass-toolbar flex items-center justify-between px-6 py-3 z-[9999] relative">
        {/* Left: Logo / Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-white tracking-tight leading-none">
                Sticky Notes
              </h1>
              <p className="text-[10px] text-white/30 font-medium tracking-wider uppercase mt-0.5">
                Dark Mode
              </p>
            </div>
          </div>

          {/* Note count badge */}
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full ml-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            <span className="text-[11px] text-white/40 font-medium">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          {/* Add Note */}
          <div className="relative">
            <button
              onClick={() => setShowNewNoteColors(!showNewNoteColors)}
              className="btn-glow flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold px-4 py-2 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-200 text-sm active:scale-95"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>New Note</span>
            </button>

            {showNewNoteColors && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNewNoteColors(false)}
                />
                <div className="absolute top-12 right-0 glass-dropdown rounded-2xl p-4 z-50 min-w-[220px] fade-in">
                  <p className="text-[11px] text-white/30 font-semibold mb-3 px-1 uppercase tracking-wider">
                    Choose a color
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {NOTE_COLORS.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => handleAddNote(c.name)}
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-150 hover:bg-white/5 group"
                      >
                        <div
                          className="w-10 h-10 rounded-xl group-hover:scale-110 transition-all duration-200 flex items-center justify-center"
                          style={{
                            backgroundColor: COLOR_MAP[c.name].bg,
                            border: `1.5px solid ${COLOR_MAP[c.name].border}`,
                            boxShadow: `0 4px 12px ${COLOR_MAP[c.name].glow}`,
                          }}
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLOR_MAP[c.name].accent }}
                          />
                        </div>
                        <span className="text-[10px] text-white/30 capitalize font-medium group-hover:text-white/50 transition-colors">
                          {c.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <button
                      onClick={() => handleAddNote('blue')}
                      className="w-full text-center text-xs text-indigo-400 hover:text-indigo-300 font-medium py-1.5 hover:bg-indigo-500/10 rounded-lg transition-all duration-150"
                    >
                      ⚡ Quick add
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Clear All */}
          {notes.length > 0 && (
            <div className="relative">
              {!showClearConfirm ? (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-red-500/15 border border-white/8 hover:border-red-500/30 text-white/40 hover:text-red-400 px-3 py-2 rounded-xl transition-all duration-200 text-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                  <span className="hidden sm:inline">Clear All</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-white px-3 py-1.5 rounded-xl text-sm fade-in">
                  <span className="text-xs text-red-400">Delete all?</span>
                  <button
                    onClick={() => {
                      clearAll();
                      setShowClearConfirm(false);
                    }}
                    className="bg-red-500 hover:bg-red-400 text-white px-2.5 py-1 rounded-lg font-semibold text-xs transition-colors"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="bg-white/10 hover:bg-white/15 text-white/60 px-2.5 py-1 rounded-lg text-xs transition-colors"
                  >
                    No
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ===== BOARD ===== */}
      <div className="flex-1 dark-board relative overflow-auto">
        {/* Empty State */}
        {notes.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center fade-in">
              <div className="float-anim mb-8">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/10 flex items-center justify-center mx-auto">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="url(#grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#a78bfa" />
                      </linearGradient>
                    </defs>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white/20 mb-2 tracking-tight">
                No notes yet
              </h2>
              <p className="text-white/10 text-base mb-8">
                Click <span className="text-indigo-400/50 font-semibold">+ New Note</span> to get started
              </p>

              <div className="flex flex-col gap-3 text-sm text-white/15 max-w-xs mx-auto">
                <div className="flex items-center gap-3 bg-white/[0.02] rounded-xl px-4 py-2.5 border border-white/[0.03]">
                  <span className="text-base">🖱️</span>
                  <span>Drag notes to move them</span>
                </div>
                <div className="flex items-center gap-3 bg-white/[0.02] rounded-xl px-4 py-2.5 border border-white/[0.03]">
                  <span className="text-base">✏️</span>
                  <span>Click a note to edit</span>
                </div>
                <div className="flex items-center gap-3 bg-white/[0.02] rounded-xl px-4 py-2.5 border border-white/[0.03]">
                  <span className="text-base">🎨</span>
                  <span>Change colors anytime</span>
                </div>
                <div className="flex items-center gap-3 bg-white/[0.02] rounded-xl px-4 py-2.5 border border-white/[0.03]">
                  <span className="text-base">💾</span>
                  <span>Auto-saved to browser</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notes */}
        {notes.map((note) => (
          <StickyNote
            key={note.id}
            note={note}
            onUpdate={updateNote}
            onDelete={deleteNote}
            onBringToFront={bringToFront}
          />
        ))}
      </div>

      {/* ===== FOOTER ===== */}
      <div className="glass-toolbar text-white/15 text-[10px] text-center py-1.5 z-[9999] flex items-center justify-center gap-4 border-t border-white/[0.04]">
        <span className="flex items-center gap-1">
          <span className="inline-block w-1 h-1 rounded-full bg-emerald-500 pulse-dot" />
          Auto-saved
        </span>
        <span>·</span>
        <span>Drag to move</span>
        <span>·</span>
        <span>Click to edit</span>
        <span>·</span>
        <span>Resize from corner</span>
      </div>
    </div>
  );
}
