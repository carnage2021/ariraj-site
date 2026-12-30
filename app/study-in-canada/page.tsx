import type { Metadata } from 'next';
import Image from 'next/image';
import coast from '@/assets/images/canada-coast-to-coast.webp';
import cnTower from '@/assets/images/cn-tower.webp';
import plane from '@/assets/images/plane.webp';
import ContactBand from '@/components/ContactBand';
import Eligibility from '@/components/Eligibility';
import { Arrow, Cloud, Heading, vars } from '@/components/ui';
import { canadaCourses, canadaFields } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Study in Canada',
  description: 'Courses, typical entry requirements, IELTS scores and PR routes for studying in Canada, with help from Ariraj Consultancy in Vadodara.',
  alternates: { canonical: '/study-in-canada' },
};

const pct = (years: number) => `${(years / 7) * 100}%`;

export default function StudyInCanada() {
  return (
    <>
      <section className="hero canada-hero" data-p="out">
        <Cloud kind="b" className="desktop" d={180} s={27} style={{ width: '25rem', left: '52%', top: '13%' }} />
        <div className="canada-plane" aria-hidden="true"><div className="plane-scroll"><div className="plane-enter"><Image className="bob" src={plane} alt="" priority sizes="60vw" /></div></div></div>
        <div className="canada-tower"><Image src={cnTower} alt="CN Tower, Toronto" priority sizes="25vw" /></div>
        <Cloud className="desktop" d={260} s={23} style={{ width: '25rem', right: '-7rem', top: '47%', zIndex: 3 }} />
        <div className="wrap canada-copy">
          <h1 className="h1"><span className="small">Study in</span><span>Canada</span></h1>
          <p>From a one-year certificate to a PhD. We help you pick the course, meet the criteria and file your study permit.</p>
          <a className="btn btn-orange" href="#eligibility">Check what you need <Arrow /></a>
        </div>
        <Cloud d={-200} s={28} style={{ width: '28rem', left: '-9rem', bottom: '-7rem', zIndex: 3 }} />
        <Cloud kind="b" d={120} s={33} style={{ width: '34rem', right: '4%', bottom: '-10rem', zIndex: 3 }} />
        <div className="hero-fade" aria-hidden="true" />
      </section>

      <section className="known screen">
        <div className="wrap known-grid">
          <div>
            <h2 className="h2">What Canada is known for</h2>
            <p>Canadian degrees and diplomas are recognised around the world by business, government and universities. These are some of the fields the country is strong in.</p>
          </div>
          <ul data-p="in" data-span="0.9">{canadaFields.map((f, i) => <li key={f} style={vars({ '--i': i * 2 + 1 })}>{f}</li>)}</ul>
        </div>
      </section>

      <section className="length screen">
        <div className="wrap">
          <Heading>How long is the course?</Heading>
          <div data-p="in" data-span="0.5" className="chart">
            <div className="chart-row chart-axis" aria-hidden="true"><span /><span>{[1, 2, 3, 4, 5, 6, 7].map((y) => <span key={y}>{y}{y === 7 && <span className="desktop"> yrs</span>}</span>)}</span></div>
            {canadaCourses.map((c) => (
              <div className="chart-row" key={c.name}>
                <span className="chart-name">{c.name}</span>
                <span className="track">
                  <span className="bar bar-max" style={{ width: pct(c.max) }} />
                  <span className={`bar ${c.name === 'PhD' ? 'bar-hot' : ''}`} style={{ width: pct(c.min) }} />
                  <span className="bar-label">{c.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Eligibility />

      <section className="jacket screen" data-p="through">
        <div className="wrap jacket-top">
          <h2 className="h2">Pack a proper jacket.</h2>
          <p>On the prairies, winter days average near −15°C. Away from the coasts, snow can stay for almost six months. It’s also one of the most beautiful countries you can study in.</p>
        </div>
        <div className="coast" tabIndex={0} role="group" aria-label="Canada from coast to coast">
          <div className="coast-in">
            <div className="coast-plane" aria-hidden="true"><Image src={plane} alt="" sizes="20vw" /></div>
            <Image src={coast} alt="Pacific forest, the Rockies, prairie fields, maple country and an Atlantic lighthouse" sizes="(max-width: 820px) 940px, 100vw" />
            <div className="coast-names"><span>British Columbia coast</span><span>Rocky Mountains</span><span>The prairies</span><span>Great Lakes maple country</span><span>Atlantic provinces</span></div>
          </div>
        </div>
      </section>

      <section className="stay">
        <div className="wrap">
          <div className="card card-orange stay-card" data-p="in">
            <div className="card-copy">
              <h2 className="h2">Thinking of staying after?</h2>
              <p>Most Canadian PR routes, like Express Entry and the Provincial Nominee Programs, score you on education, work experience and language. We assess your profile and handle the application.</p>
              <a className="btn btn-navy" href="#enquire">Ask about PR <Arrow /></a>
            </div>
            <div className="art profile desktop" aria-hidden="true" style={vars({ '--d': '12rem' })}>
              <div><b>Your PR profile</b>{[['Education', 86], ['Work experience', 58], ['Language', 74]].map(([n, w]) => <span key={n}>{n}<i><i style={{ width: `${w}%` }} /></i></span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <ContactBand title="Ready to plan your Canada move?" message="Hi Ariraj Consultancy. I want to study in Canada." />
    </>
  );
}
