'use client';

import { useState } from 'react';
import { canadaLevels } from '@/lib/site';
import { Heading } from './ui';

const at = (v: number, r: number) => {
  const a = ((-135 + v * 30) * Math.PI) / 180;
  return [(200 + r * Math.sin(a)).toFixed(1), (200 - r * Math.cos(a)).toFixed(1)];
};
const tick = (v: number, a: number, b: number) => `M${at(v, a).join(' ')}L${at(v, b).join(' ')}`;
const BANDS = Array.from({ length: 10 }, (_, i) => i);

export default function Eligibility() {
  const [active, setActive] = useState(1);
  const level = canadaLevels[active];

  return (
    <section id="eligibility" className="screen eligibility">
      <div className="wrap">
        <Heading>What do you need?</Heading>
        <div className="levels">
          {canadaLevels.map((l, i) => <button key={l.name} type="button" className="btn level" aria-pressed={i === active} onClick={() => setActive(i)}>{l.name}</button>)}
        </div>
        <div className="need">
          <div className="gauge">
            <svg viewBox="0 0 400 340" role="img" aria-label={`IELTS requirement: ${level.big}`}>
              <circle cx="200" cy="200" r="188" fill="#071f52" />
              <path d={BANDS.map((v) => tick(v, 158, 176)).join('')} stroke="#fff" strokeWidth="5" strokeLinecap="round" />
              <path d={BANDS.slice(0, 9).map((v) => tick(v + 0.5, 166, 176)).join('')} stroke="#7fb2f2" strokeWidth="3" strokeLinecap="round" />
              {BANDS.map((v) => <text key={v} className="mono" x={at(v, 134)[0]} y={at(v, 134)[1]} fill="#fff" fontSize="24" textAnchor="middle" dominantBaseline="central">{v}</text>)}
              <g className="needle" style={{ transform: `rotate(${-135 + level.band * 30}deg)` }}><path d="M193 226L200 72L207 226Z" fill="#ff6414" /></g>
              <circle cx="200" cy="200" r="17" fill="#fff" />
              <text x="200" y="292" fill="#fff" fontSize="24" fontWeight="600" textAnchor="middle">IELTS overall</text>
            </svg>
            <p className="gauge-big">{level.big}</p>
            <p>{level.sub}</p>
          </div>
          <div className="need-list">
            <dl key={level.name} className="pop">
              {level.items.map((t) => <div key={t.title}><dt>{t.title}</dt><dd>{t.text}</dd></div>)}
            </dl>
            <p className="fine">These are typical minimums. Every college sets its own, so we check yours before you apply.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
