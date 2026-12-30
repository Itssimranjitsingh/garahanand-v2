import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { PageIntro } from '@/components/v2/PageIntro';
import { VolunteerForm } from '@/components/v2/volunteer/VolunteerForm';

type VolunteerPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  props: VolunteerPageProps
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'VolunteerPage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function VolunteerPage(props: VolunteerPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('VolunteerPage');

  return (
    <div className="bg-primary">
      <HomeNavbar />
      <main>
        <PageIntro
          eyebrow={t('eyebrow')}
          heading={t('heading')}
          intro={t('intro')}
        />
        <HomeSection tone="light">
          <div className="mx-auto max-w-3xl">
            <VolunteerForm />
          </div>
        </HomeSection>
      </main>
      <HomeFooter />
    </div>
  );
}
