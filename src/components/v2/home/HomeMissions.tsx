import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';

type Mission = {
  title: string;
  description: string;
};

const MISSION_IMAGES = [
  '/assets/main/raagiji.jpeg',
  '/assets/main/vidya.JPG',
] as const;

export async function HomeMissions() {
  const t = await getTranslations('HomeMissions');
  const missions: Mission[] = [
    {
      title: t('missions.0.title'),
      description: t('missions.0.description'),
    },
    {
      title: t('missions.1.title'),
      description: t('missions.1.description'),
    },
  ];

  return (
    <HomeSection id="missions" tone="dark">
      <SectionHeading
        tone="dark"
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />

      <div className="space-y-14 md:space-y-20">
        {missions.map((mission, index) => (
          <article
            key={mission.title}
            className="group grid items-center gap-6 md:grid-cols-12 md:gap-14"
          >
            <Image
              src={MISSION_IMAGES[index] ?? MISSION_IMAGES[0]}
              alt=""
              width={960}
              height={640}
              sizes="(max-width: 768px) 100vw, 660px"
              className="aspect-3/2 w-full rounded-sm object-cover object-[50%_30%] md:col-span-7 md:group-even:order-last"
            />
            <div className="md:col-span-5">
              <h3 className="font-display text-3xl leading-display md:text-4xl">
                {mission.title}
              </h3>
              <p className="mt-4 max-w-md text-xl text-paper/75">
                {mission.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </HomeSection>
  );
}
