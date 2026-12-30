import { steps } from '@/lib/site';
import { vars } from './ui';

// The curve runs past both edges of the 1440-wide stage so the line never ends on screen.
const PATH = 'M-720 100C-560 100 -320 50 -100 100C0 122 70 50 165 50C280 50 280 150 387 150C500 150 500 50 609 50C720 50 720 150 831 150C940 150 940 50 1053 50C1165 50 1165 150 1275 150C1400 150 1480 50 1640 60C1850 72 2000 100 2160 100';
const X = [165, 387, 609, 831, 1053, 1275];

export default function RouteSteps() {
  return (
    <section id="process" className="route" data-p="pin">
      <div className="route-pin">
        <h2 className="h2 center">Your route, step by step</h2>
        <div className="route-stage">
          <svg className="route-svg" viewBox="0 0 1440 200" fill="none" aria-hidden="true">
            <path d={PATH} stroke="#d3e8fd" strokeWidth="14" />
            <path className="route-draw" pathLength={100} d={PATH} stroke="#0b6fe0" strokeWidth="14" />
            {X.map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 150 : 50} r="13" fill="#fff" stroke="#ff6414" strokeWidth="7" />)}
            <g className="jet" style={{ offsetPath: `path('${PATH}')` }}><image href="/plane-top.webp" x="-66" y="-59" width="132" height="117" transform="rotate(180)" /></g>
          </svg>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} style={vars({ '--i': i, '--x': `${(X[i] - 165) / 16}rem` })}>
                <span className="num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
