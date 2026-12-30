'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { destinations } from '@/lib/site';
import { useTrip } from './TripProvider';
import { Arrow, Cloud, Heading } from './ui';

const CELLS = 14;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const board = (name: string) => name.toUpperCase().padEnd(CELLS, ' ');

export default function DestinationBoard() {
  const { code, setCode } = useTrip();
  const [picked, setPicked] = useState('CAN');
  const [flap, setFlap] = useState(board('Canada'));
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const current = destinations.find((d) => d.code === picked) ?? destinations[0];

  useEffect(() => () => clearInterval(timer.current), []);

  const pick = (next: string) => {
    if (next === picked && next === code) return;
    const target = board(destinations.find((d) => d.code === next)!.name);
    setPicked(next);
    setCode(next);
    clearInterval(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setFlap(target);
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      setFlap(Array.from(target, (ch, i) => (n >= 5 + i ? ch : LETTERS[Math.floor(Math.random() * 26)])).join(''));
      if (n >= CELLS + 5) clearInterval(timer.current);
    }, 48);
  };

  return (
    <section id="destinations" className="board screen">
      <div className="wrap board-inner">
        <Heading>From Vadodara to</Heading>
        <div className="flaps" role="img" aria-label={current.name}>
          {Array.from(flap, (ch, i) => <span key={i} className="flap" aria-hidden="true">{ch === ' ' ? '\u00a0' : ch}</span>)}
        </div>
        <div className="board-grid">
          <div className="board-rows">
            {destinations.map((d) => (
              <button key={d.code} type="button" className="board-row" aria-pressed={d.code === picked} onClick={() => pick(d.code)}>
                <span className="mono">{d.code}</span><span className="board-name">{d.name}</span><span className="board-tags">{d.services}</span>
              </button>
            ))}
          </div>
          <div className="board-view">
            <Cloud kind="b" s={22} style={{ width: '15.6rem', right: '-3rem', top: '1.5rem' }} />
            <div key={current.code} className={`board-landmark pop ${current.wide ? 'wide' : ''}`}><Image src={current.image} alt={current.alt} sizes="45vw" /></div>
            <div className="board-note">
              <p>{current.line}</p>
              {current.page
                ? <Link className="text-link" href={current.page}>Study in {current.name} <Arrow /></Link>
                : <a className="text-link" href="#enquire">Enquire about {current.name} <Arrow /></a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
