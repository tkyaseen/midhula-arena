import { copy, site, whatsappUrl, type Lang } from '@/data/site';
import { ArrowUpRightIcon, InstagramIcon, MapPinIcon, WhatsAppIcon } from './Icons';
import EnquiryBuilder from './EnquiryBuilder';

export default function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="visit" className="section contact-section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">{t.contactEyebrow}</p>
          <h2 id="contact-title">{t.contactTitle}</h2>
          <p className="contact-intro">{t.contactIntro}</p>
          <EnquiryBuilder lang={lang} />
        </div>

        <aside className="visit-card" aria-labelledby="visit-title">
          <div className="visit-card-icon"><MapPinIcon /></div>
          <p className="eyebrow">{t.addressLabel}</p>
          <h3 id="visit-title">{t.visitTitle}</h3>
          <address>{site.address}</address>
          <a className="text-link visit-map-link" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
            <MapPinIcon />
            {t.mapLabel}
            <ArrowUpRightIcon />
          </a>
          <div className="visit-card-divider" />
          <p className="visit-prompt">{t.visitPrompt}</p>
          <div className="visit-card-actions">
            <a
              className="button button-primary"
              href={whatsappUrl(t.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.visitWhatsapp}
            </a>
            <a className="visit-instagram" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              {site.instagramHandle}
              <ArrowUpRightIcon />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
