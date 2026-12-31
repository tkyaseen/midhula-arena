'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { copy, site, whatsappUrl, type Lang } from '@/data/site';
import Contact from './Contact';
import FishIndex from './FishIndex';
import Header from './Header';
import Hero from './Hero';
import InstagramSection from './InstagramSection';
import Journey from './Journey';
import StickyWhatsApp from './StickyWhatsApp';

export default function SitePage() {
  const [lang, setLang] = useState<Lang>('en');
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skipToContent}</a>
      <Header lang={lang} onLanguageChange={setLang} />
      <main id="main-content">
        <Hero lang={lang} />
        <FishIndex lang={lang} />
        <Journey lang={lang} />
        <InstagramSection lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top" aria-label={t.homeLabel}>
            <Image src="/assets/logo/logo.webp" alt="" width={36} height={36} sizes="36px" />
            <span>{site.name}</span>
          </a>
          <p>{t.footerNote}</p>
          <div className="footer-links">
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>
            <a href={whatsappUrl(t.defaultWhatsappMessage)} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
          </div>
        </div>
      </footer>
      <StickyWhatsApp lang={lang} />
    </>
  );
}
