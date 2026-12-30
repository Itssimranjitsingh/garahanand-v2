'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { ManuscriptButton } from '@/components/v2/manuscripts/ManuscriptButton';
import type { ManuscriptId } from '@/components/v2/manuscripts/manuscriptData';
import { MANUSCRIPTS } from '@/components/v2/manuscripts/manuscriptData';
import { ManuscriptDialog } from '@/components/v2/manuscripts/ManuscriptDialog';
import { Link } from '@/libs/I18nNavigation';

const OPEN_BOOKS: ManuscriptId[] = ['sahaskriti', 'japji_opening'];
const LARGE_SIZES = '(max-width: 1024px) 100vw, 556px';

function ManuscriptCaption(props: { id: ManuscriptId }) {
  const t = useTranslations('Manuscripts');

  return (
    <figcaption>
      <p className="font-display text-2xl leading-snug font-medium">
        {t(`items.${props.id}.title`)}
      </p>
      <p className="mt-1 text-lg leading-relaxed text-charcoal/80">
        {t(`items.${props.id}.description`)}
      </p>
    </figcaption>
  );
}

export function HomeManuscripts() {
  const t = useTranslations('HomeManuscripts');
  const [selectedId, setSelectedId] = useState<ManuscriptId | null>(null);

  return (
    <HomeSection id="manuscripts" tone="light">
      <SectionHeading
        tone="light"
        title={t('title')}
        description={t('description')}
        isStacked
      />

      <div className="grid gap-x-6 gap-y-12 lg:grid-cols-2">
        <figure className="space-y-4">
          <ManuscriptButton
            id="illuminated"
            sizes={LARGE_SIZES}
            onOpen={() => {
              setSelectedId('illuminated');
            }}
          />
          <ManuscriptCaption id="illuminated" />
        </figure>

        <div className="flex flex-col justify-between gap-12 lg:gap-8">
          {OPEN_BOOKS.map((id) => (
            <figure key={id} className="space-y-4">
              <ManuscriptButton
                id={id}
                sizes={LARGE_SIZES}
                onOpen={() => {
                  setSelectedId(id);
                }}
              />
              <ManuscriptCaption id={id} />
            </figure>
          ))}
        </div>

        <figure className="grid grid-cols-[2fr_3fr] items-center gap-6">
          {/* Not enlargeable: the source is only 220px wide. */}
          <Image
            src={MANUSCRIPTS.fresco.image}
            alt=""
            width={MANUSCRIPTS.fresco.width}
            height={MANUSCRIPTS.fresco.height}
            className="aspect-square w-full rounded-sm object-cover object-bottom"
          />
          <ManuscriptCaption id="fresco" />
        </figure>

        <figure className="grid grid-cols-[2fr_3fr] items-center gap-6">
          <ManuscriptButton
            id="painting"
            sizes="(max-width: 1024px) 40vw, 212px"
            onOpen={() => {
              setSelectedId('painting');
            }}
          />
          <ManuscriptCaption id="painting" />
        </figure>
      </div>

      <div className="mt-12 text-center md:mt-16">
        <Link href="/manuscripts" className={buttonStyles.primary}>
          {t('see_more')}
        </Link>
      </div>

      {selectedId ? (
        <ManuscriptDialog
          id={selectedId}
          onClose={() => {
            setSelectedId(null);
          }}
        />
      ) : null}
    </HomeSection>
  );
}
