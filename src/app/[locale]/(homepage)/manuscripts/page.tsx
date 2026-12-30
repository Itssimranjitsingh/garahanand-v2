import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { ManuscriptGallery } from '@/components/v2/manuscripts/ManuscriptGallery';
import { PageIntro } from '@/components/v2/PageIntro';

type ManuscriptsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  props: ManuscriptsPageProps
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'ManuscriptsPage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function ManuscriptsPage(props: ManuscriptsPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('ManuscriptsPage');

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <PageIntro heading={t('heading')} intro={t('intro')} />
        <ManuscriptGallery />
      </main>
      <HomeFooter />
    </div>
  );
}
