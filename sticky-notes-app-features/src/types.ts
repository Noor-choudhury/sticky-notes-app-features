export interface Note {
  id: string;
  text: string;
  color: NoteColor;
  x: number;
  y: number;
  zIndex: number;
  width: number;
  height: number;
  createdAt: number;
}

export type NoteColor = 'yellow' | 'pink' | 'blue' | 'green' | 'purple' | 'orange';

export const NOTE_COLORS: { name: NoteColor; emoji: string }[] = [
  { name: 'yellow', emoji: '🟡' },
  { name: 'pink', emoji: '🩷' },
  { name: 'blue', emoji: '🔵' },
  { name: 'green', emoji: '🟢' },
  { name: 'purple', emoji: '🟣' },
  { name: 'orange', emoji: '🟠' },
];

export const COLOR_MAP: Record<NoteColor, {
  bg: string;
  header: string;
  border: string;
  glow: string;
  text: string;
  accent: string;
  accentLight: string;
}> = {
  yellow: {
    bg: 'rgba(251, 191, 36, 0.08)',
    header: 'rgba(251, 191, 36, 0.15)',
    border: 'rgba(251, 191, 36, 0.25)',
    glow: 'rgba(251, 191, 36, 0.12)',
    text: '#fcd34d',
    accent: '#fbbf24',
    accentLight: '#fef3c7',
  },
  pink: {
    bg: 'rgba(244, 114, 182, 0.08)',
    header: 'rgba(244, 114, 182, 0.15)',
    border: 'rgba(244, 114, 182, 0.25)',
    glow: 'rgba(244, 114, 182, 0.12)',
    text: '#f9a8d4',
    accent: '#f472b6',
    accentLight: '#fce7f3',
  },
  blue: {
    bg: 'rgba(96, 165, 250, 0.08)',
    header: 'rgba(96, 165, 250, 0.15)',
    border: 'rgba(96, 165, 250, 0.25)',
    glow: 'rgba(96, 165, 250, 0.12)',
    text: '#93c5fd',
    accent: '#60a5fa',
    accentLight: '#dbeafe',
  },
  green: {
    bg: 'rgba(52, 211, 153, 0.08)',
    header: 'rgba(52, 211, 153, 0.15)',
    border: 'rgba(52, 211, 153, 0.25)',
    glow: 'rgba(52, 211, 153, 0.12)',
    text: '#6ee7b7',
    accent: '#34d399',
    accentLight: '#d1fae5',
  },
  purple: {
    bg: 'rgba(167, 139, 250, 0.08)',
    header: 'rgba(167, 139, 250, 0.15)',
    border: 'rgba(167, 139, 250, 0.25)',
    glow: 'rgba(167, 139, 250, 0.12)',
    text: '#c4b5fd',
    accent: '#a78bfa',
    accentLight: '#ede9fe',
  },
  orange: {
    bg: 'rgba(251, 146, 60, 0.08)',
    header: 'rgba(251, 146, 60, 0.15)',
    border: 'rgba(251, 146, 60, 0.25)',
    glow: 'rgba(251, 146, 60, 0.12)',
    text: '#fdba74',
    accent: '#fb923c',
    accentLight: '#ffedd5',
  },
};
