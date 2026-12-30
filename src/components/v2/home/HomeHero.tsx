import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { buttonStyles } from '@/components/v2/home/buttonStyles';

export function HomeHero() {
  const t = useTranslations('HomeHero');

  return (
    <section className="bg-paper text-charcoal">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:py-16 lg:gap-16">
        <div>
          <Image
            src="/assets/others/satgur_prasad.png"
            alt={t('satgur_prasad_image_alt')}
            width={1280}
            height={853}
            sizes="14rem"
            preload
            className="mb-6 h-auto w-48 opacity-80 md:w-56"
          />
          <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-display tracking-display">
            {t('title_line_1')}{' '}
            <em className="block text-rust">{t('title_line_2')}</em>
          </h1>
          <p className="mt-6 max-w-lg text-xl text-charcoal/80">
            {t('description')}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#learn" className={buttonStyles.primary}>
              {t('primary_cta')}
            </a>
            <a href="#about" className={buttonStyles.outlineLight}>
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
    </section>
  );
}
