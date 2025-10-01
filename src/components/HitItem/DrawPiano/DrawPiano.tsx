import { PianoPosition } from '@/types/schema';
import s from './DrawPiano.module.scss';

interface DrawPianoProps {
  chord: PianoPosition;
}

export default function DrawPiano({ chord }: DrawPianoProps) {
  // MIDI notes 60-83 (C4 to B5) - two octaves
  const startNote = 60;
  const endNote = 83;
  
  // Convert MIDI numbers to note names for display with octave
  const getMidiNoteName = (midi: number) => {
    const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const octave = Math.floor(midi / 12) - 1;
    return noteNames[midi % 12];
  };

  // Get octave number for display
  const getOctaveNumber = (midi: number) => {
    return Math.floor(midi / 12) - 1;
  };

  // Check if a key should be highlighted
  const isKeyPressed = (midi: number) => {
    return chord.keys.includes(midi);
  };

  // Get fingering for a specific key
  const getFingeringForKey = (midi: number) => {
    const keyIndex = chord.keys.indexOf(midi);
    return keyIndex !== -1 ? chord.fingering[keyIndex] : null;
  };

  // Generate white keys for 2 octaves
  const whiteKeyMidi = [];
  for (let octave = 0; octave < 2; octave++) {
    const octaveStart = startNote + (octave * 12);
    whiteKeyMidi.push(
      octaveStart,      // C
      octaveStart + 2,  // D
      octaveStart + 4,  // E
      octaveStart + 5,  // F
      octaveStart + 7,  // G
      octaveStart + 9,  // A
      octaveStart + 11  // B
    );
  }
  
  // Generate black keys for 2 octaves with their positions
  const blackKeyData = [];
  for (let octave = 0; octave < 2; octave++) {
    const octaveStart = startNote + (octave * 12);
    const baseOffset = octave * 140; // 7 white keys * 20px width each
    
    blackKeyData.push(
      { midi: octaveStart + 1, leftOffset: baseOffset + 14 },  // C#
      { midi: octaveStart + 3, leftOffset: baseOffset + 34 },  // D#
      { midi: octaveStart + 6, leftOffset: baseOffset + 74 },  // F#
      { midi: octaveStart + 8, leftOffset: baseOffset + 94 },  // G#
      { midi: octaveStart + 10, leftOffset: baseOffset + 114 } // A#
    );
  }

  return (
    <div className={s.DrawPiano}>
      <div className={s.pianoContainer}>
        <div className={s.info}>
          <div className={s.hand}>{chord.hand} Hand</div>
          <div className={s.position}>{chord.position}</div>
        </div>
        
        <div className={s.piano}>
          {/* White keys */}
          <div className={s.whiteKeys}>
            {whiteKeyMidi.map(midi => {
              const isPressed = isKeyPressed(midi);
              const fingering = getFingeringForKey(midi);
              const noteName = getMidiNoteName(midi);
              const octave = getOctaveNumber(midi);
              
              return (
                <div
                  key={midi}
                  className={`${s.whiteKey} ${isPressed ? s.pressed : ''}`}
                >
                  <div className={s.noteName}>
                    {noteName}
                    {noteName === 'C' && <span className={s.octave}>{octave}</span>}
                  </div>
                  {fingering && <div className={s.fingering}>{fingering}</div>}
                </div>
              );
            })}
          </div>

          {/* Black keys */}
          <div className={s.blackKeys}>
            {blackKeyData.map(({ midi, leftOffset }) => {
              const isPressed = isKeyPressed(midi);
              const fingering = getFingeringForKey(midi);
              
              return (
                <div
                  key={midi}
                  className={`${s.blackKey} ${isPressed ? s.pressed : ''}`}
                  style={{ left: `${leftOffset}px` }}
                >
                  {fingering && <div className={s.fingering}>{fingering}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}