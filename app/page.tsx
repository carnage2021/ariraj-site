import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import bigBen from '@/assets/images/big-ben.webp';
import cloudA from '@/assets/images/cloud-a.webp';
import cloudB from '@/assets/images/cloud-b.webp';
import cnTower from '@/assets/images/cn-tower.webp';
import eiffelTower from '@/assets/images/eiffel-tower.webp';
import goldenGate from '@/assets/images/golden-gate.webp';
import operaHouse from '@/assets/images/opera-house.webp';
import plane from '@/assets/images/plane.webp';
import skyTower from '@/assets/images/sky-tower.webp';
import DestinationBoard from '@/components/DestinationBoard';
import EnquiryPass from '@/components/EnquiryPass';
import RouteSteps from '@/components/RouteSteps';
import { TripProvider } from '@/components/TripProvider';
import { Arrow, Cloud, Heading, PaperPlane, vars } from '@/components/ui';
import { studentVideos } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const landmarks = [
  { img: goldenGate, left: '21%', h: 15.5, d: 40, t: 0.75 },
  { img: operaHouse, left: '2.5%', h: 9.6, d: 90, t: 0.6 },
  { img: bigBen, left: '53%', h: 23, d: 70, t: 0.7 },
  { img: eiffelTower, left: '63%', h: 21, d: 110, t: 0.85, desktop: true },
  { img: cnTower, left: '79%', h: 27, d: 60, t: 0.8 },
  { img: skyTower, left: '90%', h: 20.5, d: 120, t: 0.95, desktop: true },
];

const words = 'Admissions, study permits, PR, visitor visas, passports and English coaching.'.split(' ');
const wordsBlue = 'Everything your move needs, under one roof.'.split(' ');

export default function Home() {
  return (
    <TripProvider>
      <section className="hero" data-p="out">
        <Cloud className="desktop" d={160} s={24} style={{ width: '24rem', right: '-9rem', top: '42%' }} />
        <Cloud kind="b" className="desktop" d={-120} s={31} style={{ width: '18rem', left: '-6.5rem', top: '46%' }} />
        <div className="wrap hero-top">
          <h1 className="h1"><span>Study, work or</span><span>settle abroad.</span></h1>
          <div className="hero-side">
            <p>Visas, admissions and English coaching from one office in Alkapuri, Vadodara. Let’s make it happen.</p>
            <a className="btn btn-orange" href="#enquire">Enquire now <Arrow /></a>
          </div>
        </div>
        <div className="landmarks" aria-hidden="true">
          {landmarks.map((l) => (
            <div key={l.left} className={`landmark ${l.desktop ? 'desktop' : ''}`} style={{ left: l.left, ...vars({ '--h': `${l.h}rem`, '--d': `${l.d}px`, '--t': `${l.t}s` }) }}>
              <Image src={l.img} alt="" sizes="30vw" loading="eager" />
            </div>
          ))}
        </div>
        <div className="hero-plane"><div className="plane-scroll"><div className="plane-enter"><Image className="bob" src={plane} alt="White and blue airliner in Ariraj colours taking off over world landmarks" priority sizes="(max-width: 820px) 165vw, 95vw" /></div></div></div>
        <Cloud d={-200} s={28} style={{ width: '28rem', left: '-7rem', bottom: '-7.5rem', zIndex: 3 }} />
        <Cloud kind="b" d={90} s={34} style={{ width: '32rem', left: '36%', bottom: '-10.5rem', zIndex: 3 }} />
        <Cloud d={220} s={25} style={{ width: '30rem', right: '-7rem', bottom: '-8rem', zIndex: 3 }} />
        <div className="hero-fade" aria-hidden="true" />
      </section>

      <section className="statement">
        <div className="wrap" data-p="in" data-span="0.95">
          <p>
            {words.map((w, i) => <span key={i}><span className="word" style={vars({ '--i': i })}>{w}</span> </span>)}
            {wordsBlue.map((w, i) => <span key={w}><span className="word blue" style={vars({ '--i': i + words.length })}>{w}</span> </span>)}
          </p>
        </div>
      </section>

      <DestinationBoard />

      <section id="services" className="services">
        <div className="wrap">
          <Heading>Pick your reason to fly.</Heading>

          <article className="card card-blue" data-p="in" style={vars({ '--n': 0 })}>
            <div className="card-copy">
              <h3>Student visa</h3>
              <p>Admissions and study permits for Canada, Australia, the UK, the USA, New Zealand and Europe.</p>
              <Link className="btn btn-white" href="/study-in-canada">Study in Canada <Arrow /></Link>
            </div>
            <div aria-hidden="true">
              <Image className="art desktop" src={cloudA} alt="" sizes="35vw" style={{ width: '31rem', right: '-2.5rem', top: '1.6rem', ...vars({ '--d': '3.5rem' }) }} />
              <Image className="art" src={cnTower} alt="" sizes="15vw" style={{ height: '26rem', width: 'auto', right: '21rem', bottom: '-1.4rem', ...vars({ '--d': '12rem' }) }} />
              <Image className="art" src={bigBen} alt="" sizes="15vw" style={{ height: '23rem', width: 'auto', right: '11.5rem', bottom: '-1.6rem', ...vars({ '--d': '18rem' }) }} />
              <Image className="art" src={skyTower} alt="" sizes="15vw" style={{ height: '20rem', width: 'auto', right: '2.5rem', bottom: '-1.2rem', ...vars({ '--d': '15rem' }) }} />
            </div>
          </article>

          <article className="card card-sky" data-p="in" style={vars({ '--n': 1 })}>
            <div className="card-copy">
              <h3>Immigration and PR</h3>
              <p>Profile assessment, documents, letter drafting, filing and follow-up with the authorities.</p>
            </div>
            <Image className="art art-wide" src={goldenGate} alt="" sizes="60vw" style={{ width: '45rem', right: '-3rem', bottom: '-1.6rem', ...vars({ '--d': '9rem' }) }} />
          </article>

          <article className="card card-orange" data-p="in" style={vars({ '--n': 2 })}>
            <div className="card-copy">
              <h3>Visitor visa</h3>
              <p>Family, holidays or a short trip to Canada, the UK, Australia, New Zealand or the USA.</p>
            </div>
            <Image className="art desktop" src={cloudB} alt="" sizes="30vw" style={{ width: '21rem', right: '4%', top: '6%', ...vars({ '--d': '-4rem' }) }} />
            <Image className="art art-wide" src={operaHouse} alt="" sizes="60vw" style={{ width: '46rem', right: '-2rem', bottom: '-.7rem', ...vars({ '--d': '11rem' }) }} />
          </article>

          <article className="card card-navy" data-p="in" style={vars({ '--n': 3 })}>
            <div className="card-copy">
              <h3>Passport service</h3>
              <p>No passport yet? Start here. We help you apply for one before the visa work begins.</p>
            </div>
            <div className="art passport" aria-hidden="true" style={vars({ '--d': '14rem' })}>
              <div className="passport-page" />
              <div className="passport-cover">
                <svg viewBox="0 0 170 170" fill="none" stroke="#fff" strokeWidth="5"><circle cx="85" cy="85" r="78" /><ellipse cx="85" cy="85" rx="34" ry="78" /><path d="M7 85h156M18 46h134M18 124h134" /></svg>
                <span>PASSPORT</span>
              </div>
            </div>
            <svg className="stamp desktop" viewBox="0 0 230 230" fill="none" aria-hidden="true"><circle cx="115" cy="115" r="106" stroke="#ff6414" strokeWidth="8" /><circle cx="115" cy="115" r="82" stroke="#ff6414" strokeWidth="3" strokeDasharray="6 7" /><path d="M58 128l114-40-32 60-24-13-14 25-6-30z" fill="#ff6414" /></svg>
          </article>
        </div>
      </section>

      <section id="coaching" className="coaching screen">
        <div className="wrap coaching-top">
          <Heading>Get the score first.</Heading>
          <p>Our own classes for the English tests universities and visa offices ask for, taught with more than one method.</p>
        </div>
        <div className="belts" data-p="through" role="img" aria-label="Coaching for IELTS, PTE, TOEFL, UKVI, CAF and Spoken English">
          <div className="belt belt-a" aria-hidden="true"><span>IELTS</span><PaperPlane /><span>PTE</span><PaperPlane /><span>TOEFL</span><PaperPlane /><span>IELTS</span><PaperPlane /><span>PTE</span></div>
          <div className="belt belt-b" aria-hidden="true"><span>UKVI</span><i /><span>CAF</span><i /><span>Spoken English</span><i /><span>UKVI</span><i /><span>CAF</span></div>
        </div>
      </section>

      <RouteSteps />

      {studentVideos.length > 0 && (
        <section className="videos">
          <div className="wrap">
            <Heading>Hear it from our students</Heading>
            <div className="video-grid">
              {studentVideos.map((v) => <figure key={v.src}><video controls preload="none" playsInline poster={v.poster} src={v.src} aria-label={v.title} /><figcaption>{v.title}</figcaption></figure>)}
            </div>
          </div>
        </section>
      )}

      <EnquiryPass />
    </TripProvider>
  );
}
