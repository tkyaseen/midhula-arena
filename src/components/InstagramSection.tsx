import Image from 'next/image';
import { copy, instagramPosts, site, type Lang } from '@/data/site';
import { ArrowUpRightIcon, InstagramIcon } from './Icons';

export default function InstagramSection({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="instagram" className="section instagram-section" aria-labelledby="instagram-title">
      <div className="container">
        <div className="section-heading section-heading-split section-heading-light">
          <div>
            <p className="eyebrow">{t.instagramEyebrow}</p>
            <h2 id="instagram-title">{t.instagramTitle}</h2>
          </div>
          <p>{t.instagramIntro}</p>
        </div>
        <div className="instagram-grid">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.instagramHandle}: ${post.alt[lang]}`}
            >
              <Image
                src={post.image}
                alt={post.alt[lang]}
                fill
                sizes="(max-width: 639px) 50vw, (max-width: 899px) 33vw, 40vw"
                fetchPriority="low"
              />
            </a>
          ))}
        </div>
        <a className="button button-ghost-light instagram-link" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
          <InstagramIcon />
          {t.instagramCta}
          <ArrowUpRightIcon />
        </a>
      </div>
    </section>
  );
}
