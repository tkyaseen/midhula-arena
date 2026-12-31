'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { copy, whatsappUrl, type Lang } from '@/data/site';
import { ArrowUpRightIcon, MapPinIcon, WhatsAppIcon } from './Icons';
import { useMediaQuery } from './useMediaQuery';

export default function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isDesktop) return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => {
      if (motionQuery.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // The real poster remains visible if autoplay is blocked.
        });
      }
    };
    updatePlayback();
    motionQuery.addEventListener('change', updatePlayback);
    return () => motionQuery.removeEventListener('change', updatePlayback);
  }, [isDesktop]);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-shell">
        <div className="hero-copy">
          <p className="eyebrow"><MapPinIcon />{t.heroLocation}</p>
          <h1 id="hero-title">
            {t.heroTitle}
            <span>{t.heroTitleAccent}</span>
          </h1>
          <p className="hero-lead">{t.heroIntro}</p>
          <div className="hero-buttons">
            <a
              className="button button-primary"
              href={whatsappUrl(t.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.orderWhatsapp}
            </a>
            <a className="button button-ghost" href="#our-fish">
              {t.seeOurFish}
              <ArrowUpRightIcon />
            </a>
          </div>
          <ul className="hero-proof" aria-label={t.heroProofLabel}>
            <li>{t.heroProofOne}</li>
            <li>{t.heroProofTwo}</li>
            <li>{t.heroProofThree}</li>
          </ul>
        </div>

        <div className="hero-visual">
          {isDesktop ? (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="metadata"
              poster="/assets/hero/poster.webp"
              aria-label={t.heroVideoAlt}
            >
              <source src="/assets/hero/fish-swimming.mp4" type="video/mp4" />
            </video>
          ) : (
            <Image
              src="/assets/hero/poster-mobile.webp"
              alt={t.heroVideoAlt}
              width={640}
              height={360}
              sizes="(max-width: 767px) 100vw, 50vw"
              priority
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              unoptimized
            />
          )}
          <div className="hero-glass-card">
            <MapPinIcon />
            <div>
              <strong>{t.heroGlassTitle}</strong>
              <span>{t.heroGlassText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
