import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeActivities } from '@/components/v2/home/HomeActivities';
import { HomeCamps } from '@/components/v2/home/HomeCamps';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeHero } from '@/components/v2/home/HomeHero';
import { HomeLarivaar } from '@/components/v2/home/HomeLarivaar';
import { HomeManuscripts } from '@/components/v2/home/HomeManuscripts';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSeva } from '@/components/v2/home/HomeSeva';
import { HomeTeacher } from '@/components/v2/home/HomeTeacher';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'HomePage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function HomePage(props: Props) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <HomeHero />
        <HomeManuscripts />
        <HomeLarivaar />
        <HomeActivities />
        <HomeCamps />
        <HomeTeacher />
        <HomeSeva />
      </main>
      <HomeFooter />
    </div>
  );
}
