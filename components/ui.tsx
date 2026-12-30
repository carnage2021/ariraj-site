import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import cloudA from '@/assets/images/cloud-a.webp';
import cloudB from '@/assets/images/cloud-b.webp';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 7h19M14 1l6 6-6 6" />
    </svg>
  );
}

export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M2 34L58 6 42 56 30 40 20 52 18 36z" fill="#ff6414" />
    </svg>
  );
}

/** Drifting cloud. `d` is how far it slides while the section scrolls. */
export function Cloud({ kind = 'a', className = '', d = 0, s = 26, style }: { kind?: 'a' | 'b'; className?: string; d?: number; s?: number; style: CSSProperties }) {
  return (
    <div className={`cloud ${className}`} aria-hidden="true" style={{ ...style, ...vars({ '--d': `${d}px`, '--s': `${s}s` }) }}>
      <Image src={kind === 'a' ? cloudA : cloudB} alt="" sizes="35vw" />
    </div>
  );
}

export function Heading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div data-p="in">
      <h2 className={`h2 up ${className}`}>{children}</h2>
    </div>
  );
}
