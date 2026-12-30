import Link from 'next/link';
import { Arrow, Cloud } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="hero lost">
      <Cloud s={24} style={{ width: '26rem', left: '-4rem', bottom: '10%' }} />
      <Cloud kind="b" s={30} style={{ width: '24rem', right: '-3rem', top: '22%' }} />
      <div className="wrap band-copy">
        <h1 className="h1">Wrong gate.</h1>
        <p>This page doesn’t exist, or it has moved.</p>
        <Link className="btn btn-orange" href="/">Back to home <Arrow /></Link>
      </div>
    </section>
  );
}
