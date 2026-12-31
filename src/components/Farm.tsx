import Image from 'next/image';
import { copy, type Lang } from '@/data/site';
import { MapPinIcon } from './Icons';

export default function Farm({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="farm" className="section farm-section" aria-labelledby="farm-title">
      <div className="container farm-grid">
        <div className="farm-seal">
          <Image
            src="/assets/logo/logo.webp"
            alt={t.logoAlt}
            width={340}
            height={340}
            sizes="(max-width: 799px) 160px, 340px"
          />
        </div>
        <div className="farm-copy">
          <h2 id="farm-title">{t.farmTitle}</h2>
          <p>{t.farmStory}</p>
          <p className="farm-location"><MapPinIcon />{t.farmLocation}</p>
        </div>
      </div>
    </section>
  );
}
