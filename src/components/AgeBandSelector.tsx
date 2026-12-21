import type { AgeBand, Language } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface AgeBandSelectorProps {
  value: AgeBand;
  onChange: (band: AgeBand) => void;
  language: Language;
}

const BANDS: AgeBand[] = ['6-9', '10-14', '15-19'];

export function AgeBandSelector({ value, onChange, language }: AgeBandSelectorProps) {
  return (
    <div className="age-band-bar" role="group" aria-label={t(UI_TEXT.ageBands.label, language)}>
      {BANDS.map((band) => (
        <button
          key={band}
          className={`age-pill ${value === band ? 'active' : ''}`}
          onClick={() => onChange(band)}
          aria-pressed={value === band}
        >
          {t(UI_TEXT.ageBands[band], language)}
        </button>
      ))}
    </div>
  );
}
