import type { Metadata } from 'next';
import Image from 'next/image';
import planet from '@/assets/images/planet.webp';
import plane from '@/assets/images/plane.webp';
import ContactBand from '@/components/ContactBand';
import { Arrow, Cloud, Heading, vars } from '@/components/ui';
import { directionsLink, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Ariraj Consultancy is a visa, immigration and English coaching office in Alkapuri, Vadodara. Meet our mission and how we work with every client.',
  alternates: { canonical: '/about' },
};

const promises = [
  { shape: 'round', color: 'orange', r: -11, title: 'Checked', text: 'Your eligibility comes first, before any form is filled.' },
  { shape: 'box', color: 'blue', r: 5, title: 'Explained', text: 'Every document and its format, in plain words.' },
  { shape: 'round', color: 'navy', r: 9, title: 'Options', text: 'Another visa or country, if it suits you better.' },
  { shape: 'box', color: 'navy', r: -6, title: 'Filed', text: 'Prepared and submitted to the right authority.' },
  { shape: 'round', color: 'blue', r: 7, title: 'Updated', text: 'We tell you what is needed and where things stand.' },
  { shape: 'box', color: 'orange', r: -4, title: 'Prepared', text: 'One-on-one practice before your interview.' },
] as const;

export default function About() {
  return (
    <>
      <section className="hero about-hero" data-p="out">
        <Cloud kind="b" className="desktop" d={160} s={29} style={{ width: '21rem', left: '26%', top: '66%' }} />
        <div className="planet"><div className="planet-turn"><Image src={planet} alt="Small globe with the CN Tower, Sydney Opera House, Big Ben, Golden Gate Bridge, Eiffel Tower and Sky Tower standing on it" priority sizes="(max-width: 820px) 130vw, 65vw" /></div>
          <div className="orbit" aria-hidden="true"><Image src={plane} alt="" sizes="22vw" /></div>
        </div>
        <div className="wrap about-copy">
          <h1 className="h1"><span>Your success</span><span>is our goal.</span></h1>
          <p>Ariraj Consultancy helps people from Vadodara study, work and settle in other countries. We take on the rules and the paperwork, one person at a time.</p>
          <a className="btn btn-orange" href="#visit">Come and meet us <Arrow /></a>
        </div>
        <Cloud d={-160} s={28} style={{ width: '26rem', left: '-8rem', bottom: '-7rem', zIndex: 3 }} />
        <Cloud kind="b" d={120} s={33} style={{ width: '36rem', right: '10%', bottom: '-11rem', zIndex: 3 }} />
        <div className="hero-fade" aria-hidden="true" />
      </section>

      <section className="aims screen">
        <div className="wrap aims-grid">
          <article className="aim aim-blue" data-p="in"><div className="up"><h2 className="h2">Our mission</h2><p>To give you a one-stop solution for immigration, done well and under one roof, and to get you your visa.</p></div></article>
          <article className="aim aim-sky" data-p="in" data-span="0.75"><div className="up"><h2 className="h2">Our vision</h2><p>To be one of the leading and most promising companies in the field of immigration.</p></div></article>
        </div>
      </section>

      <section className="stamps screen">
        <div className="wrap">
          <Heading>Every client gets these six</Heading>
          <ul className="spread" data-p="in" data-span="0.7">
            {promises.map((p, i) => (
              <li key={p.title} style={vars({ '--i': i, '--r': `${p.r}deg` })}>
                <span className={`mark ${p.shape} mark-${p.color}`}>{p.title}</span>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="visit screen">
        <div className="wrap visit-grid">
          <div className="visit-copy">
            <h2 className="h2">Come and see us in Alkapuri</h2>
            <address>{site.address}</address>
            <p className="visit-lines">
              <a href={site.phone.href}>{site.phone.label}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <a className="btn btn-orange" href={directionsLink} target="_blank" rel="noopener noreferrer">Get directions <Arrow /></a>
          </div>
          <iframe className="map" title="Map to Ariraj Consultancy, Alkapuri, Vadodara" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
        </div>
      </section>

      <ContactBand title="Tell us where you want to go." message="Hi Ariraj Consultancy. I would like to know more about your services." />
    </>
  );
}
