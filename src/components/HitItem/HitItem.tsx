import { Chord, isGuitarChord, isPianoChord } from '@/types/schema';
import s from './HitItem.module.scss';
import DrawChord from './DrawChord/DrawChord';
import DrawPiano from './DrawPiano/DrawPiano';

interface HitItemProps {
  hit: Chord;
}

export default function HitItem({ hit }: HitItemProps) {
  const firstPosition = hit.positions[0];
  const posCount = hit.positions.length;
  
  return (
    <div className={s.HitItem}>
      <h2>{hit.key + hit.suffix}</h2>
      <div className={s.instrumentBadge}>
        {hit.instrument === 'guitar' ? '🎸' : '🎹'} {hit.instrument}
      </div>
      
      {isGuitarChord(hit) && (
        <DrawChord chord={hit.positions[0]} />
      )}
      
      {isPianoChord(hit) && (
        <DrawPiano chord={hit.positions[0]} />
      )}
      
      <div id={s.posCount}>
        {posCount > 1 ? `${posCount} positions` : '1 position'}
      </div>
    </div>
  );
}