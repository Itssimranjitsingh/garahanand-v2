'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { ManuscriptButton } from './ManuscriptButton';
import type { ManuscriptId } from './manuscriptData';
import { ManuscriptDialog } from './ManuscriptDialog';

const GURBANI: ManuscriptId[] = [
  'japji_gold',
  'burhanpur_beed',
  'japji_opening',
  'japji_plain',
  'illuminated',
  'asa_di_vaar',
  'japji_arch',
  'anand_sahib',
  'so_dar',
  'satto_wali_gali_beed',
  'siri_raag',
  'sahaskriti',
  'nitnem_pothi',
];

const DASAM_GRANTH: ManuscriptId[] = [
  'jaap_circle',
  'jaap_arch',
  'jaap_lotus',
  'zafarnama_gurmukhi',
  'zafarnama_persian',
  'bhagauti',
  'patna_misl',
];

const PAINTINGS: ManuscriptId[] = [
  'lotus',
  'open_pothi',
  'guru_amar_das',
  'painting',
];

function ManuscriptGroup(props: {
  heading: string;
  ids: ManuscriptId[];
  onOpen: (id: ManuscriptId) => void;
}) {
  const t = useTranslations('Manuscripts');

  return (
    <section>
      <h2 className="mb-8 font-display text-3xl leading-display md:text-4xl">
        {props.heading}
      </h2>
      <div className="columns-2 gap-4 sm:gap-6 lg:columns-3">
        {props.ids.map((id) => (
          <figure key={id} className="mb-8 break-inside-avoid sm:mb-10">
            <ManuscriptButton
              id={id}
              sizes="(max-width: 1024px) 50vw, 363px"
              onOpen={() => {
                props.onOpen(id);
              }}
            />
            <figcaption className="mt-3">
              <p className="font-display text-xl leading-snug font-medium sm:text-2xl">
                {t(`items.${id}.title`)}
              </p>
              {/* Too narrow on phones, where the enlarged view shows it. */}
              <p className="mt-1 text-lg leading-relaxed text-charcoal/80 max-sm:hidden">
                {t(`items.${id}.description`)}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ManuscriptGallery() {
  const t = useTranslations('ManuscriptsPage');
  const [selectedId, setSelectedId] = useState<ManuscriptId | null>(null);

  return (
    <HomeSection tone="light">
      <div className="space-y-12 md:space-y-16">
        <ManuscriptGroup
          heading={t('gurbani_heading')}
          ids={GURBANI}
          onOpen={setSelectedId}
        />
        <ManuscriptGroup
          heading={t('dasam_granth_heading')}
          ids={DASAM_GRANTH}
          onOpen={setSelectedId}
        />
        <ManuscriptGroup
          heading={t('paintings_heading')}
          ids={PAINTINGS}
          onOpen={setSelectedId}
        />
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
