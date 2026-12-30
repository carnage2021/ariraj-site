import Image from 'next/image';
import planeFront from '@/assets/images/plane-front.webp';
import { site, whatsappLink } from '@/lib/site';
import { Arrow, Cloud } from './ui';

/** Closing call to action used on every inner page. */
export default function ContactBand({ title, message }: { title: string; message: string }) {
  return (
    <section id="enquire" className="band screen" data-p="in" data-span="1">
      <Cloud s={26} style={{ width: '26rem', left: '-7rem', bottom: '4rem' }} />
      <Cloud kind="b" s={31} style={{ width: '24rem', right: '-6rem', bottom: '8rem' }} />
      <div className="wrap band-copy">
        <h2 className="h2 white">{title}</h2>
        <div className="band-actions">
          <a className="btn btn-orange" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp <Arrow /></a>
          <a className="btn btn-white" href={site.phone.href}>Call {site.phone.label}</a>
        </div>
      </div>
      <div className="front band-plane" aria-hidden="true"><Image src={planeFront} alt="" sizes="85vw" /></div>
    </section>
  );
}
