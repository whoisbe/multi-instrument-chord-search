// Base chord interface
export interface BaseChord {
  key: string;
  suffix: string;
  instrument: 'guitar' | 'piano';
}

// Guitar-specific position interface
export interface GuitarPosition {
  frets: number[];
  fingers: number[];
  barres: number[];
  capo?: boolean;
  baseFret: number;
  midi: number[];
}

// Piano-specific position interface
export interface PianoPosition {
  hand: 'left' | 'right' | 'both';
  keys: number[];
  fingering: number[];
  position: string;
  midi: number[];
}

// Union type for positions
export type ChordPosition = GuitarPosition | PianoPosition;

// Guitar chord interface
export interface GuitarChord extends BaseChord {
  instrument: 'guitar';
  positions: GuitarPosition[];
}

// Piano chord interface
export interface PianoChord extends BaseChord {
  instrument: 'piano';
  positions: PianoPosition[];
}

// Union type for all chords
export type Chord = GuitarChord | PianoChord;

// Type guards
export function isGuitarChord(chord: Chord): chord is GuitarChord {
  return chord.instrument === 'guitar';
}

export function isPianoChord(chord: Chord): chord is PianoChord {
  return chord.instrument === 'piano';
}

export function isGuitarPosition(position: ChordPosition): position is GuitarPosition {
  return 'frets' in position;
}

export function isPianoPosition(position: ChordPosition): position is PianoPosition {
  return 'hand' in position;
}

// Legacy compatibility (for existing guitar chord code)
export type _GuitarChord = GuitarChord;
export type _chordPosition = GuitarPosition;