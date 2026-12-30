import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { buttonStyles } from '@/components/v2/home/buttonStyles';

export function HomeHero() {
  const t = useTranslations('HomeHero');

  return (
    <section className="bg-primary text-cream">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:py-16 lg:gap-16">
        <div>
          <Image
            src="/assets/others/satgur_prasad_white.png"
            alt={t('satgur_prasad_image_alt')}
            width={1536}
            height={1024}
            sizes="14rem"
            preload
            className="mb-6 h-auto w-48 md:w-56"
          />
          <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-display tracking-display">
            {t('title_line_1')}{' '}
            <em className="block text-gold">{t('title_line_2')}</em>
          </h1>
          <p className="mt-6 max-w-lg text-xl text-cream/80">
            {t('description')}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#learn" className={buttonStyles.primary}>
              {t('primary_cta')}
            </a>
            <a href="#about" className={buttonStyles.outlineDark}>
              {t('secondary_cta')}
            </a>
          </div>
        </div>

        {/* Square crop keeps the frame on the handwritten page only. */}
        <Image
          src="/assets/others/manuscript-bg.jpeg"
          alt=""
          width={768}
          height={1024}
          sizes="(max-width: 768px) 100vw, 540px"
          preload
          className="aspect-square w-full rounded-sm object-cover object-[50%_45%]"
        />
      </div>

      <figure className="border-t border-gold/15 px-5 py-8 text-center sm:px-8 md:py-10">
        <p
          lang="pa"
          className="font-gurmukhi text-[clamp(1.375rem,3.1vw,3rem)] leading-[1.7] wrap-anywhere text-cream"
        >
          {t('mool_mantar_larivaar')}
        </p>
        <figcaption className="mt-2 text-base text-gold">
          {t('mool_mantar_caption')}
        </figcaption>
      </figure>
    </section>
  );
}
