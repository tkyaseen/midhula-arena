'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { copy, navigation, site, whatsappUrl, type Lang } from '@/data/site';
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons';

type HeaderProps = {
  lang: Lang;
  onLanguageChange: (lang: Lang) => void;
};

export default function Header({ lang, onLanguageChange }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={t.homeLabel} onClick={() => setOpen(false)}>
          <Image src="/assets/logo/logo.webp" alt={t.logoAlt} width={44} height={44} sizes="44px" priority />
          <span className="brand-name">{site.name}</span>
        </a>

        <nav className="desktop-nav" aria-label={t.primaryNav}>
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label[lang]}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>

          <div className="language-toggle" role="group" aria-label={t.languageSwitch}>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => onLanguageChange('en')}>
              {t.englishShort}
            </button>
            <button type="button" aria-pressed={lang === 'ml'} onClick={() => onLanguageChange('ml')}>
              {t.malayalamShort}
            </button>
          </div>

          <a
            className="header-whatsapp"
            href={whatsappUrl(t.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.orderWhatsapp}
          >
            <WhatsAppIcon />
            <span>{t.whatsapp}</span>
          </a>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label={t.primaryNav}>
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label[lang]}
            </a>
          ))}
          <a
            className="mobile-nav-cta"
            href={whatsappUrl(t.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <WhatsAppIcon />
            {t.orderWhatsapp}
          </a>
        </nav>
      )}
    </header>
  );
}
