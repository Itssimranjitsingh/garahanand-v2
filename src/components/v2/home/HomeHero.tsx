import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { buttonStyles } from '@/components/v2/home/buttonStyles';

export function HomeHero() {
  const t = useTranslations('HomeHero');

  return (
    <section className="relative bg-ink text-paper">
      {/* The text sits on the right from `md` up, so it never covers Guru Arjan Dev Ji on the left. */}
      <div className="relative md:absolute md:inset-0">
        <Image
          src="/assets/others/guru-arjan-dev-ji-fresco.jpg"
          alt=""
          width={960}
          height={412}
          sizes="100vw"
          preload
          className="aspect-4/3 w-full object-cover object-[30%_50%] md:aspect-auto md:h-full md:object-[40%_50%]"
        />
        <div className="absolute inset-0 hidden bg-ink/70 md:block" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 py-12 sm:px-8 md:py-16">
        {/* `aspect-9/5` deliberately stretches the 3:2 artwork wider. */}
        <Image
          src="/assets/others/satgur_prasad_white.png"
          alt={t('satgur_prasad_image_alt')}
          width={1536}
          height={1024}
          sizes="(max-width: 768px) 19rem, 24rem"
          preload
          className="mx-auto mb-8 aspect-9/5 h-auto w-76 md:w-96"
        />
        <div className="md:ml-auto md:w-1/2 md:pl-6">
          <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-display tracking-display">
            {t('heading_line_1')}{' '}
            <em className="block text-gold-light">{t('heading_line_2')}</em>
          </h1>
          <p className="mt-6 max-w-lg text-xl">{t('description')}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#learn" className={buttonStyles.primaryDark}>
              {t('primary_cta')}
            </a>
            <a href="#about" className={buttonStyles.outlineDark}>
              {t('secondary_cta')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
