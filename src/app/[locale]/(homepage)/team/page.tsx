import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { PageIntro } from '@/components/v2/PageIntro';
import { TeamMembers } from '@/components/v2/team/TeamMembers';

type TeamPageProps = {
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: 'Team — GarhAnand',
  description:
    'Meet the GarhAnand team serving the preservation and teaching of Larivaar Gurmukhi.',
};

export default async function TeamPage(props: TeamPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('TeamPage');

  return (
    <div className="bg-paper">
      <HomeNavbar />
      <main>
        <PageIntro
          eyebrow="Our team"
          heading="The sangat behind GarhAnand"
          intro="GarhAnand is carried by sevadar, teachers, and students working together to preserve Larivaar learning and strengthen the traditions of the Panth."
        />
        <HomeSection tone="light">
          <p className="mb-12 max-w-3xl font-display text-2xl leading-relaxed text-balance md:mb-16 md:text-3xl md:leading-relaxed">
            {t('contact_invitation')}
          </p>
          <TeamMembers />
        </HomeSection>
      </main>
      <HomeFooter />
    </div>
  );
}
