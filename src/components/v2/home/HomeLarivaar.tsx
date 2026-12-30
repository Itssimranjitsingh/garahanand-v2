'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';

type LarivaarWord = {
  gurmukhi: string;
  roman: string;
  meaning: string;
};

type InfoCard = {
  title: string;
  description: string;
};

function ModeButton(props: {
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.isActive}
      onClick={props.onClick}
      className={`min-h-11 cursor-pointer rounded-sm px-6 text-lg transition-colors duration-300 ${
        props.isActive ? 'bg-gold text-ink' : 'text-paper/80 hover:text-paper'
      }`}
    >
      {props.children}
    </button>
  );
}

export function HomeLarivaar() {
  const t = useTranslations('HomeLarivaar');
  const words: LarivaarWord[] = [
    {
      gurmukhi: t('gurdas_words.0.gurmukhi'),
      roman: t('gurdas_words.0.roman'),
      meaning: t('gurdas_words.0.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.1.gurmukhi'),
      roman: t('gurdas_words.1.roman'),
      meaning: t('gurdas_words.1.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.2.gurmukhi'),
      roman: t('gurdas_words.2.roman'),
      meaning: t('gurdas_words.2.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.3.gurmukhi'),
      roman: t('gurdas_words.3.roman'),
      meaning: t('gurdas_words.3.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.4.gurmukhi'),
      roman: t('gurdas_words.4.roman'),
      meaning: t('gurdas_words.4.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.5.gurmukhi'),
      roman: t('gurdas_words.5.roman'),
      meaning: t('gurdas_words.5.meaning'),
    },
    {
      gurmukhi: t('gurdas_words.6.gurmukhi'),
      roman: t('gurdas_words.6.roman'),
      meaning: t('gurdas_words.6.meaning'),
    },
  ];
  const infoCards: InfoCard[] = [
    {
      title: t('cards.0.title'),
      description: t('cards.0.description'),
    },
    {
      title: t('cards.1.title'),
      description: t('cards.1.description'),
    },
    {
      title: t('select_card_title'),
      description: t('select_card_description'),
    },
  ];
  const [isLarivaar, setIsLarivaar] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedWord = words[selectedIndex];
  /** Kept inside the last word's button so it never wraps onto its own line. */
  const endMark = isLarivaar ? '॥' : '\u00A0।';

  return (
    <HomeSection id="learn" tone="aged">
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('select_description')}
      />

      <div className="rounded-sm bg-ink px-5 py-8 sm:px-10 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex gap-1 rounded-sm bg-lapis p-1">
            <ModeButton
              isActive={isLarivaar}
              onClick={() => {
                setIsLarivaar(true);
              }}
            >
              {t('larivaar_toggle')}
            </ModeButton>
            <ModeButton
              isActive={!isLarivaar}
              onClick={() => {
                setIsLarivaar(false);
              }}
            >
              {t('pad_ched_toggle')}
            </ModeButton>
          </div>
          <p className="text-base text-gold">{t('gurdas_source')}</p>
        </div>

        <div
          lang="pa"
          className="my-8 font-gurmukhi text-[clamp(1.75rem,4.4vw,3.25rem)] leading-[1.8] md:my-12"
        >
          {words.map((word, index) => (
            <button
              key={word.gurmukhi}
              type="button"
              aria-pressed={selectedIndex === index}
              onMouseEnter={() => {
                setSelectedIndex(index);
              }}
              onClick={() => {
                setSelectedIndex(index);
              }}
              className={`cursor-pointer transition-all duration-300 ${
                isLarivaar ? 'mr-0' : 'mr-[0.35em]'
              } ${selectedIndex === index ? 'text-gold' : 'text-paper'}`}
            >
              {word.gurmukhi}
              {index === words.length - 1 ? endMark : null}
            </button>
          ))}
        </div>

        {selectedWord ? (
          <p
            aria-live="polite"
            className="flex flex-wrap items-baseline gap-x-4 border-t border-gold/20 pt-6 text-xl"
          >
            <span lang="pa" className="font-gurmukhi text-2xl text-gold">
              {selectedWord.gurmukhi}
            </span>
            <span className="italic">{selectedWord.roman}</span>
            <span className="text-paper/80">{selectedWord.meaning}</span>
          </p>
        ) : null}
      </div>

      <dl className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
        {infoCards.map((card) => (
          <div key={card.title}>
            <dt className="font-display text-2xl">{card.title}</dt>
            <dd className="mt-2 text-lg text-charcoal/80">
              {card.description}
            </dd>
          </div>
        ))}
      </dl>
    </HomeSection>
  );
}
