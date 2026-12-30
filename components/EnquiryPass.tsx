'use client';

import Image from 'next/image';
import { useState } from 'react';
import planeFront from '@/assets/images/plane-front.webp';
import { destinations, purposes, site, whatsappLink } from '@/lib/site';
import { useTrip } from './TripProvider';
import { Arrow, Cloud, PaperPlane } from './ui';

export default function EnquiryPass() {
  const { code, setCode } = useTrip();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [why, setWhy] = useState(purposes[0]);
  const to = destinations.find((d) => d.code === code) ?? destinations[0];
  const message = `Hi Ariraj Consultancy${name.trim() ? `, I am ${name.trim()}` : ''}. I want to go to ${to.name} (${why}).${phone.trim() ? ` My number: ${phone.trim()}` : ''}`;

  return (
    <section id="enquire" className="enquire screen" data-p="in" data-span="1">
      <Cloud s={26} style={{ width: '27rem', left: '-7rem', top: '42%' }} />
      <Cloud kind="b" s={31} style={{ width: '25rem', right: '-6rem', top: '54%' }} />
      <div className="wrap">
        <h2 className="h2 center white">Where do you want to go?</h2>
        <div className="front-box" aria-hidden="true"><div className="front"><Image className="bob" src={planeFront} alt="" sizes="70vw" /></div></div>
        <div className="pass-shadow">
          <div className="pass">
            <form className="pass-form" onSubmit={(e) => { e.preventDefault(); window.open(whatsappLink(message), '_blank', 'noopener'); }}>
              <div className="fields">
                <label>Your name<input name="name" autoComplete="name" required placeholder="As on your passport" value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
                <label>Where to<select name="to" value={code} onChange={(e) => setCode(e.target.value)}>{destinations.map((d) => <option key={d.code} value={d.code}>{d.name}</option>)}</select></label>
                <label>What for<select name="why" value={why} onChange={(e) => setWhy(e.target.value)}>{purposes.map((p) => <option key={p}>{p}</option>)}</select></label>
              </div>
              <div className="pass-send">
                <button type="submit" className="btn btn-orange">Send on WhatsApp <Arrow /></button>
                <span>or call <a href={site.phone.href}>{site.phone.label}</a></span>
              </div>
            </form>
            <div className="stub">
              <div className="stub-route mono"><span>BDQ</span><PaperPlane className="stub-plane" /><span>{to.code}</span></div>
              <dl>
                <div><dt>Passenger</dt><dd>{name.trim() || 'Your name'}</dd></div>
                <div><dt>To</dt><dd>{to.name}</dd></div>
                <div><dt>Purpose</dt><dd>{why}</dd></div>
              </dl>
              <div className="barcode" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
