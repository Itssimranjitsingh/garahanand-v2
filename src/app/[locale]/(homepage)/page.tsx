import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeActivities } from '@/components/v2/home/HomeActivities';
import { HomeAnnouncements } from '@/components/v2/home/HomeAnnouncements';
import { HomeCamps } from '@/components/v2/home/HomeCamps';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeHero } from '@/components/v2/home/HomeHero';
import { HomeLarivaar } from '@/components/v2/home/HomeLarivaar';
import { HomeManuscripts } from '@/components/v2/home/HomeManuscripts';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSeva } from '@/components/v2/home/HomeSeva';
import { HomeTeacher } from '@/components/v2/home/HomeTeacher';
import { client } from '@/sanity/client';
import { HOME_ANNOUNCEMENTS_QUERY } from '@/sanity/queries';
import type { Announcement } from '@/sanity/types';

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 60;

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

  const announcements = await client.fetch<Announcement[]>(
    HOME_ANNOUNCEMENTS_QUERY,
    { locale }
  );

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <HomeHero />
        {announcements.length > 0 ? (
          <HomeAnnouncements announcements={announcements} />
        ) : null}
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
