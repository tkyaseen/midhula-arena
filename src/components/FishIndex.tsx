'use client';

import Image from 'next/image';
import { useState } from 'react';
import { copy, featuredFish, formatPrice, priceGroups, whatsappUrl, type Lang } from '@/data/site';
import { ArrowUpRightIcon, WhatsAppIcon } from './Icons';

const filterCategories: Record<string, string> = {
  swordtails: 'Swordtail',
  platies: 'Platy',
  guppies: 'Guppy',
};

export default function FishIndex({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [filter, setFilter] = useState('all');
  const filters = [
    { id: 'all', label: t.allFish },
    ...priceGroups.map((group) => ({ id: group.id, label: group.label[lang] })),
  ];
  const visibleFish = filter === 'all'
    ? featuredFish
    : featuredFish.filter((fish) => fish.category[lang] === filterCategories[filter]);
  const priceFor = (price: number | null) => price === null
    ? t.priceUnavailable
    : formatPrice(price, t.priceUnit);
  const messageFor = (name: string) => t.fishWhatsappMessage.replace('{fish}', name);

  return (
    <section id="our-fish" className="section fish-section" aria-labelledby="fish-title">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">{t.fishEyebrow}</p>
            <h2 id="fish-title">{t.ourFishTitle}</h2>
          </div>
          <p>{t.ourFishIntro}</p>
        </div>

        <div className="fish-filter" role="group" aria-label={t.filterLabel}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="fish-grid" aria-live="polite">
          {visibleFish.map((fish) => (
            <article className="fish-card" key={fish.id}>
              <div className="fish-card-media">
                <Image
                  src={fish.image}
                  alt={fish.alt[lang]}
                  fill
                  sizes="(max-width: 639px) 45vw, (max-width: 899px) 50vw, (max-width: 1199px) 33vw, 55vw"
                  fetchPriority="low"
                />
                <span className="fish-category">{fish.category[lang]}</span>
              </div>
              <div className="fish-card-content">
                <div>
                  <h3>{fish.name}</h3>
                  <p className="fish-price">{priceFor(fish.price)}</p>
                </div>
                <a
                  className="text-link fish-card-cta"
                  href={whatsappUrl(messageFor(fish.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.askAboutFish}: ${fish.name}`}
                >
                  <WhatsAppIcon />
                  <span className="fish-cta-full">{t.askAboutFish}</span>
                  <span className="fish-cta-short">{t.enquireShort}</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </article>
          ))}
        </div>

        <details className="price-details">
          <summary>
            <span>{t.moreVarieties}</span>
            <span aria-hidden="true">+</span>
          </summary>
          <p className="price-list-note">{t.priceListNote}</p>
          <div className="price-groups">
            {priceGroups.map((group) => (
              <div className="price-group" key={group.id}>
                <h3>{group.label[lang]}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a
                        className="price-item-link"
                        href={whatsappUrl(messageFor(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.askAboutFish}: ${item.name}, ${priceFor(item.price)}`}
                      >
                        <span>{item.name}</span>
                        <span className="price-value">{priceFor(item.price)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
