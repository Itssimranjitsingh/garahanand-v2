import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { Link } from '@/libs/I18nNavigation';

export function HomeHero() {
  const t = useTranslations('HomeHero');

  return (
    <section className="relative bg-ink text-paper">
      {/* Text never covers a face in the painting: phones show Bhai Gurdas Ji writing, between the heading and the description; from `sm` up Guru Arjan Dev Ji is on the left. */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/assets/others/guru-arjan-dev-ji-fresco.jpg"
          alt=""
          width={960}
          height={412}
          sizes="100vw"
          preload
          className="absolute bottom-0 h-[113%] w-full object-cover object-[59%_50%] sm:h-full sm:object-[55%_50%] lg:object-[85%_50%] xl:right-0 xl:w-[110%] xl:max-w-none xl:object-right"
        />
        <div className="absolute inset-0 bg-ink/65 sm:bg-ink/75" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 pt-6 pb-10 text-center sm:px-8 sm:py-14">
        {/* `aspect-9/5` deliberately stretches the 3:2 artwork wider. */}
        <Image
          src="/assets/others/satgur_prasad_white.png"
          alt={t('satgur_prasad_image_alt')}
          width={1536}
          height={1024}
          sizes="(max-width: 640px) 17rem, 24rem"
          preload
          className="mx-auto mb-2 aspect-9/5 h-auto w-68 sm:mb-6 sm:w-96"
        />
        <h1 className="font-display text-[clamp(1.75rem,9vw,2.75rem)] leading-display tracking-display sm:text-[clamp(2.75rem,5vw,3.5rem)]">
          {t('heading_line_1')}{' '}
          <em className="text-gold-light">{t('heading_line_2')}</em>
        </h1>
        <p className="mx-auto mt-48 max-w-xl text-lg text-balance sm:mt-5 sm:text-xl">
          {t('description')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 sm:mt-8">
          <Link href="/learn" className={buttonStyles.primaryDark}>
            {t('primary_cta')}
          </Link>
          <a href="#about" className={buttonStyles.outlineDark}>
            {t('secondary_cta')}
          </a>
        </div>
      </div>
      <div aria-hidden className="illuminated-band relative" />
    </section>
  );
}
