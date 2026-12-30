import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { ManuscriptId } from './manuscriptData';
import { MANUSCRIPTS } from './manuscriptData';

export function ManuscriptButton(props: {
  id: ManuscriptId;
  sizes: string;
  onOpen: () => void;
}) {
  const t = useTranslations('Manuscripts');
  const { image, width, height } = MANUSCRIPTS[props.id];

  return (
    <button
      type="button"
      aria-label={t('enlarge', { title: t(`items.${props.id}.title`) })}
      onClick={props.onOpen}
      className="block w-full cursor-zoom-in transition-opacity duration-300 hover:opacity-85"
    >
      <Image
        src={image}
        alt=""
        width={width}
        height={height}
        sizes={props.sizes}
        className="plate w-full rounded-sm"
      />
    </button>
  );
}
