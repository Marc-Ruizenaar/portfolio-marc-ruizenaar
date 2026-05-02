import { MARQUEE_ITEMS } from './constants';

export function MarqueeStrip() {
  const dup = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrap" aria-hidden>
      <div className="marquee-track">
        {dup.map((label, i) => (
          <span key={`${label}-${i}`} className="marquee-item">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
