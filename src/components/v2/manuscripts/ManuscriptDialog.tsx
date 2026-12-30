import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Dialog } from '@/components/v2/Dialog';
import type { ManuscriptId } from './manuscriptData';
import { MANUSCRIPTS } from './manuscriptData';

const TITLE_ID = 'manuscript-title';

/**
 * Enlarged view of one manuscript or painting.
 *
 * @param props Picture to show and close handler.
 * @returns The opened modal dialog.
 */
export function ManuscriptDialog(props: {
  id: ManuscriptId;
  onClose: () => void;
}) {
  const t = useTranslations('Manuscripts');
  const { image, width, height, credit } = MANUSCRIPTS[props.id];
  const title = t(`items.${props.id}.title`);

  return (
    <Dialog
      labelledBy={TITLE_ID}
      closeLabel={t('close')}
      onClose={props.onClose}
    >
      <h3
        id={TITLE_ID}
        className="font-display text-3xl leading-display md:text-4xl"
      >
        {title}
      </h3>
      <p className="mt-2 text-lg text-charcoal/80">
        {t(`items.${props.id}.description`)}
      </p>
      <Image
        src={image}
        alt={title}
        width={width}
        height={height}
        sizes="(max-width: 1024px) 100vw, 960px"
        className="mx-auto mt-6 rounded-sm"
      />
      {credit ? (
        <p className="mt-4 text-base text-slate">
          {t('source', { name: credit })}
        </p>
      ) : null}
    </Dialog>
  );
}
