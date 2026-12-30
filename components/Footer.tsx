import Image from 'next/image';
import logo from '@/assets/images/logo.webp';
import { directionsLink, site, whatsappLink } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div><span className="footer-logo"><Image src={logo} alt="Ariraj Consultancy" sizes="240px" /></span></div>
          <div>
            <h2>Visit</h2>
            <address>{site.address}</address>
            <a href={directionsLink} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
          <div>
            <h2>Talk</h2>
            <a href={site.phone.href}>{site.phone.label}</a>
            <a href={whatsappLink('Hi Ariraj Consultancy.')} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsapp.label}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <h2>Partner with us</h2>
            <a href={`mailto:${site.partnersEmail}`}>{site.partnersEmail}</a>
          </div>
        </div>
        <p className="footer-line" aria-hidden="true">Let’s make it happen.</p>
        <div className="footer-end"><span>© {new Date().getFullYear()} Ariraj Consultancy</span><a href="#top">Back to top</a></div>
      </div>
    </footer>
  );
}
