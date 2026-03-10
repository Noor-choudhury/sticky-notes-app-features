import { useState, useRef, useEffect, useCallback } from 'react';
import type { Note, NoteColor } from '../types';
import { NOTE_COLORS, COLOR_MAP } from '../types';

interface StickyNoteProps {
  note: Note;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onBringToFront: (id: string) => void;
}

export default function StickyNote({
  note,
  onUpdate,
  onDelete,
  onBringToFront,
}: StickyNoteProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const noteRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const colorPickerRef = useRef<HTMLDivElement>(null);

  const colors = COLOR_MAP[note.color];

  // Drag handlers
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('.no-drag')) return;
      e.preventDefault();
      onBringToFront(note.id);
      setIsDragging(true);
      dragOffset.current = {
        x: e.clientX - note.x,
        y: e.clientY - note.y,
      };
    },
    [note.id, note.x, note.y, onBringToFront]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newX = Math.max(0, e.clientX - dragOffset.current.x);
      const newY = Math.max(0, e.clientY - dragOffset.current.y);
      onUpdate(note.id, { x: newX, y: newY });
    };

    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, note.id, onUpdate]);

  // Touch drag handlers
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if ((e.target as HTMLElement).closest('.no-drag')) return;
      const touch = e.touches[0];
      onBringToFront(note.id);
      setIsDragging(true);
      dragOffset.current = {
        x: touch.clientX - note.x,
        y: touch.clientY - note.y,
      };
    },
    [note.id, note.x, note.y, onBringToFront]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const newX = Math.max(0, touch.clientX - dragOffset.current.x);
      const newY = Math.max(0, touch.clientY - dragOffset.current.y);
      onUpdate(note.id, { x: newX, y: newY });
    };

    const handleTouchEnd = () => setIsDragging(false);

    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, note.id, onUpdate]);

  // Close color picker on outside click
  useEffect(() => {
    if (!showColorPicker) return;
    const handleClick = (e: MouseEvent) => {
      if (
        colorPickerRef.current &&
        !colorPickerRef.current.contains(e.target as Node)
      ) {
        setShowColorPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showColorPicker]);

  // Focus textarea on edit
  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(note.id), 280);
  };

  const handleColorChange = (color: NoteColor) => {
    onUpdate(note.id, { color });
    setShowColorPicker(false);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate(note.id, { text: e.target.value });
  };

  const handleNoteClick = () => {
    onBringToFront(note.id);
    if (!isEditing) setIsEditing(true);
  };

  // Resize handler
  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onBringToFront(note.id);

      const startX = e.clientX;
      const startY = e.clientY;
      const startW = note.width;
      const startH = note.height;

      const onMouseMove = (ev: MouseEvent) => {
        const newW = Math.max(200, startW + (ev.clientX - startX));
        const newH = Math.max(150, startH + (ev.clientY - startY));
        onUpdate(note.id, { width: newW, height: newH });
      };

      const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    },
    [note.id, note.width, note.height, onUpdate, onBringToFront]
  );

  const formattedDate = new Date(note.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      ref={noteRef}
      className={`absolute select-none rounded-2xl transition-all duration-200 ${
        isDragging ? 'note-shadow-drag scale-[1.03]' : 'note-shadow'
      } ${isDeleting ? 'note-delete' : 'note-appear'}`}
      style={{
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
        zIndex: note.zIndex,
        backgroundColor: colors.bg,
        borderLeft: `3px solid ${colors.accent}`,
        border: `1px solid ${colors.border}`,
        borderLeftWidth: '3px',
        borderLeftColor: colors.accent,
        cursor: isDragging ? 'grabbing' : 'default',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onClick={handleNoteClick}
    >
      {/* Glow effect behind note */}
      <div
        className="absolute -inset-1 rounded-2xl opacity-30 blur-xl -z-10 transition-opacity duration-300"
        style={{
          background: colors.glow,
          opacity: isDragging ? 0.5 : 0.2,
        }}
      />

      {/* Header Bar */}
      <div
        className="flex items-center justify-between px-3 py-2 rounded-t-2xl cursor-grab active:cursor-grabbing"
        style={{ backgroundColor: colors.header }}
      >
        <div className="flex items-center gap-2">
          {/* Accent dot */}
          <div
            className="w-2.5 h-2.5 rounded-full pulse-dot"
            style={{ backgroundColor: colors.accent }}
          />
          <span className="text-[10px] font-medium tracking-wider uppercase" style={{ color: colors.text, opacity: 0.6 }}>
            {formattedDate}
          </span>
        </div>

        <div className="flex items-center gap-1 no-drag">
          {/* Color Picker Button */}
          <div className="relative" ref={colorPickerRef}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowColorPicker(!showColorPicker);
              }}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 hover:bg-white/10"
              title="Change color"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="8" r="2" fill={colors.text} />
                <circle cx="8" cy="14" r="2" fill={colors.text} />
                <circle cx="16" cy="14" r="2" fill={colors.text} />
              </svg>
            </button>

            {showColorPicker && (
              <div className="absolute top-9 left-0 glass-dropdown rounded-xl p-2.5 flex gap-2 z-50">
                {NOTE_COLORS.map((c) => (
                  <button
                    key={c.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleColorChange(c.name);
                    }}
                    className={`w-7 h-7 rounded-full transition-all duration-200 hover:scale-125 ${
                      note.color === c.name
                        ? 'ring-2 ring-offset-2 ring-offset-[#14142380] scale-110'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: COLOR_MAP[c.name].accent,
                      boxShadow: note.color === c.name ? `0 0 0 2px ${COLOR_MAP[c.name].accent}` : 'none',
                    }}
                    title={c.name}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Edit Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(!isEditing);
            }}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 ${
              isEditing ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
            title={isEditing ? 'Done editing' : 'Edit note'}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>

          {/* Delete Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 hover:bg-red-500/20 group"
            title="Delete note"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" className="group-hover:stroke-red-400 transition-colors" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3.5 h-[calc(100%-42px)] overflow-hidden no-drag">
        {isEditing ? (
          <textarea
            ref={textareaRef}
            value={note.text}
            onChange={handleTextChange}
            onBlur={() => setIsEditing(false)}
            placeholder="Type your note here..."
            className="note-textarea"
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          />
        ) : (
          <div
            className="w-full h-full text-sm leading-relaxed whitespace-pre-wrap overflow-auto cursor-text"
            style={{ color: 'rgba(255,255,255,0.7)' }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {note.text || (
              <span className="text-white/20 italic text-sm">Click to add text...</span>
            )}
          </div>
        )}
      </div>

      {/* Resize Handle */}
      <div
        className="absolute bottom-0 right-0 w-6 h-6 cursor-se-resize no-drag flex items-end justify-end p-1"
        onMouseDown={handleResizeMouseDown}
        style={{ touchAction: 'none' }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" className="opacity-30">
          <line x1="9" y1="1" x2="1" y2="9" stroke={colors.accent} strokeWidth="1.5" />
          <line x1="9" y1="5" x2="5" y2="9" stroke={colors.accent} strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
