'use client';

import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { Dialog } from '@/components/v2/Dialog';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { HomeSection } from '@/components/v2/home/HomeSection';

const TEACHER_IMAGE = '/assets/others/jathedar-simranjeet-singh.jpeg';
const LETTER_TITLE_ID = 'jathedar-letter-title';

function JathedarLetter() {
  const locale = useLocale();
  const t = useTranslations('HomeTeacher');
  const letterParagraphs = [
    t('letter_paragraphs.0'),
    t('letter_paragraphs.1'),
    t('letter_paragraphs.2'),
    t('letter_paragraphs.3'),
    t('letter_paragraphs.4'),
    t('letter_paragraphs.5'),
    t('letter_paragraphs.6'),
    t('letter_paragraphs.7'),
    t('letter_paragraphs.8'),
    t('letter_paragraphs.9'),
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Image
          src={TEACHER_IMAGE}
          alt={t('image_alt')}
          width={760}
          height={1024}
          sizes="160px"
          className="plate aspect-4/5 w-32 rounded-sm object-cover object-top sm:w-40"
        />
        <div>
          <h3
            id={LETTER_TITLE_ID}
            className="font-display text-4xl leading-display tracking-display"
          >
            {t('title')}
          </h3>
          <p lang={locale} className="mt-3 font-gurmukhi text-lg text-rust">
            {t('name')}
          </p>
        </div>
      </div>

      <div
        lang={locale}
        className="space-y-6 font-gurmukhi text-lg leading-[1.95] text-charcoal/90"
      >
        <p className="text-xl leading-[1.95] whitespace-pre-line text-charcoal">
          {t('opening_verse')}
        </p>

        {letterParagraphs.slice(0, 7).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <blockquote className="py-4 text-center">
          <p className="text-2xl leading-[1.8] text-rust">{t('pull_quote')}</p>
          <p className="mt-3">{t('reflection')}</p>
        </blockquote>

        {letterParagraphs.slice(7).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <p>{t('closing_prayer')}</p>

        <footer className="border-t border-charcoal/15 pt-6 text-charcoal">
          <p>{t('closing_line')}</p>
          <p className="text-rust">{t('role')}</p>
          <p className="font-medium">{t('name')}</p>
        </footer>
      </div>
    </div>
  );
}

export function HomeTeacher() {
  const locale = useLocale();
  const t = useTranslations('HomeTeacher');
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <HomeSection id="about" tone="aged">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
        <figure className="max-w-md">
          <Image
            src={TEACHER_IMAGE}
            alt={t('image_alt')}
            width={760}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 416px"
            className="plate aspect-4/5 w-full rounded-sm object-cover object-top"
          />
          <figcaption lang={locale} className="mt-4 font-gurmukhi">
            <p className="text-xl">{t('name')}</p>
            <p className="mt-1 text-base text-rust">{t('role')}</p>
          </figcaption>
        </figure>

        <div>
          <p className="mb-2 font-display text-lg text-rust italic">
            {t('eyebrow')}
          </p>
          <h2 className="font-display text-4xl leading-display tracking-display md:text-5xl">
            {t('title')}
          </h2>
          <div lang={locale} className="mt-8 space-y-6 font-gurmukhi">
            <p className="text-xl leading-[1.95] whitespace-pre-line md:text-2xl md:leading-[1.95]">
              {t('opening_verse')}
            </p>
            <p className="max-w-2xl text-lg leading-[1.9] text-charcoal/80">
              {t('excerpt')}
            </p>
            <blockquote>
              <p className="text-xl leading-[1.8] text-rust">
                {t('pull_quote')}
              </p>
              <p className="mt-1 text-lg leading-[1.8] text-charcoal/80">
                {t('pull_quote_caption')}
              </p>
            </blockquote>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsLetterOpen(true);
            }}
            className={`mt-9 ${buttonStyles.outlineLight}`}
          >
            {t('read_complete_letter')}
          </button>
        </div>
      </div>

      {isLetterOpen ? (
        <Dialog
          labelledBy={LETTER_TITLE_ID}
          closeLabel={t('close_letter')}
          onClose={() => {
            setIsLetterOpen(false);
          }}
        >
          <JathedarLetter />
        </Dialog>
      ) : null}
    </HomeSection>
  );
}
