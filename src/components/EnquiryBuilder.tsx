'use client';

import { useState } from 'react';
import { copy, priceGroups, whatsappUrl, type Lang } from '@/data/site';
import { ArrowUpRightIcon, WhatsAppIcon } from './Icons';

export default function EnquiryBuilder({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');

  const enquiryMessage = [
    t.enquiryDefaultMessage,
    name.trim() ? `Name: ${name.trim()}` : '',
    category ? `Fish category: ${category}` : '',
    message.trim() ? `Message: ${message.trim()}` : '',
  ].filter(Boolean).join('\n');

  return (
    <div className="enquiry-builder">
      <div className="enquiry-fields">
        <label className="enquiry-field">
          <span>{t.enquiryNameLabel}</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t.enquiryNamePlaceholder}
            autoComplete="name"
            maxLength={80}
          />
        </label>
        <label className="enquiry-field">
          <span>{t.enquiryFishLabel}</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">{t.notSureYet}</option>
            {priceGroups.map((group) => (
              <option key={group.id} value={group.label[lang]}>{group.label[lang]}</option>
            ))}
          </select>
        </label>
        <label className="enquiry-field enquiry-field-full">
          <span>{t.enquiryMessageLabel}</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={t.enquiryMessagePlaceholder}
            maxLength={500}
            rows={3}
          />
        </label>
      </div>
      <a
        className="button button-primary enquiry-submit"
        href={whatsappUrl(enquiryMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        {t.enquirySubmit}
        <ArrowUpRightIcon />
      </a>
      <p className="enquiry-note">{t.enquiryNote}</p>
    </div>
  );
}
