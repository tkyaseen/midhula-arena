'use client';

import { useEffect, useState } from 'react';
import { copy, whatsappUrl, type Lang } from '@/data/site';
import { WhatsAppIcon } from './Icons';

export default function StickyWhatsApp({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.querySelector<HTMLElement>('#top');
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 120 : 600;
      setVisible(window.scrollY > threshold);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <a
      className="sticky-whatsapp"
      href={whatsappUrl(t.defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.stickyWhatsapp}
    >
      <WhatsAppIcon />
      <span>{t.whatsapp}</span>
    </a>
  );
}
