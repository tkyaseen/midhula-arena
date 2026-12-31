import Image from 'next/image';
import { copy, journeySteps, whatsappUrl, type Lang } from '@/data/site';
import { ArrowUpRightIcon, WhatsAppIcon } from './Icons';

export default function Journey({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const netStep = journeySteps.find((step) => step.id === 'net') ?? journeySteps[0];

  return (
    <section id="journey" className="section journey-section" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-heading section-heading-split section-heading-light">
          <div>
            <p className="eyebrow">{t.journeyEyebrow}</p>
            <h2 id="journey-title">{t.journeyTitle}</h2>
          </div>
          <p>{t.journeyIntro}</p>
        </div>

        <div className="journey-layout">
          <div className="journey-photo">
            <Image
              src={netStep.image ?? '/assets/fish/midnight-platy.webp'}
              alt={t.journeyPhotoAlt}
              width={900}
              height={1200}
              sizes="(max-width: 899px) 90vw, 45vw"
              fetchPriority="low"
            />
            <p className="journey-photo-note">{t.journeyPhotoNote}</p>
          </div>
          <ol className="journey-steps">
            {journeySteps.map((step, index) => (
              <li className="journey-step" key={step.id}>
                <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title[lang]}</h3>
                  <p>{step.body[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <a
          className="button button-primary journey-cta"
          href={whatsappUrl(t.defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          {t.journeyCta}
          <ArrowUpRightIcon />
        </a>
      </div>
    </section>
  );
}
