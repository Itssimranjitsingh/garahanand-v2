'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { Dialog } from '@/components/v2/Dialog';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';

type GalleryCategory = 'gurbani' | 'tradition' | 'camps' | 'online';

type Activity = {
  category: GalleryCategory;
  image: string;
  title: string;
  description: string;
  gallery_title: string;
};

const GALLERY_TITLE_ID = 'activity-gallery-title';

const GALLERY_IMAGES: Record<GalleryCategory, string[]> = {
  gurbani: Array.from({ length: 12 }, (_, i) => `/assets/main/gw${i}.jpeg`),
  tradition: Array.from({ length: 10 }, (_, i) => `/assets/main/pt${i}.jpeg`),
  camps: Array.from({ length: 19 }, (_, i) => `/assets/main/cw${i}.jpeg`),
  online: Array.from({ length: 7 }, (_, i) => `/assets/main/ol${i}.jpeg`),
};

function ActivityCard(props: { activity: Activity; onOpen: () => void }) {
  const t = useTranslations('HomeActivities');

  return (
    <button
      type="button"
      onClick={props.onOpen}
      className="group flex cursor-pointer flex-col text-left"
    >
      <Image
        src={props.activity.image}
        alt=""
        width={640}
        height={480}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
        className="aspect-4/3 w-full rounded-sm object-cover transition-opacity duration-300 group-hover:opacity-85"
      />
      <span className="mt-5 font-display text-2xl leading-snug font-medium">
        {props.activity.title}
      </span>
      <span className="mt-2 mb-4 text-lg leading-relaxed text-paper/75">
        {props.activity.description}
      </span>
      <span className="mt-auto text-lg text-gold-light underline decoration-gold-light/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-gold-light">
        {t('view_photos', {
          count: GALLERY_IMAGES[props.activity.category].length,
        })}
      </span>
    </button>
  );
}

export function HomeActivities() {
  const t = useTranslations('HomeActivities');
  const activities: Activity[] = [
    {
      category: 'gurbani',
      image: '/assets/main/gw3.jpeg',
      title: t('activities.0.title'),
      description: t('activities.0.description'),
      gallery_title: t('activities.0.gallery_title'),
    },
    {
      category: 'tradition',
      image: '/assets/main/pt0.jpeg',
      title: t('activities.1.title'),
      description: t('activities.1.description'),
      gallery_title: t('activities.1.gallery_title'),
    },
    {
      category: 'camps',
      image: '/assets/main/cw0.jpeg',
      title: t('activities.2.title'),
      description: t('activities.2.description'),
      gallery_title: t('activities.2.gallery_title'),
    },
    {
      category: 'online',
      image: '/assets/main/ol2.jpeg',
      title: t('activities.3.title'),
      description: t('activities.3.description'),
      gallery_title: t('activities.3.gallery_title'),
    },
  ];
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory | null>(null);
  const selectedActivity = activities.find(
    (activity) => activity.category === selectedCategory
  );

  return (
    <HomeSection id="activities" tone="dark">
      <SectionHeading
        tone="dark"
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />

      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((activity) => (
          <ActivityCard
            key={activity.category}
            activity={activity}
            onOpen={() => {
              setSelectedCategory(activity.category);
            }}
          />
        ))}
      </div>

      {selectedActivity ? (
        <Dialog
          labelledBy={GALLERY_TITLE_ID}
          closeLabel={t('close_gallery')}
          onClose={() => {
            setSelectedCategory(null);
          }}
        >
          <h3
            id={GALLERY_TITLE_ID}
            className="mb-6 font-display text-3xl leading-display md:text-4xl"
          >
            {selectedActivity.gallery_title}
          </h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {GALLERY_IMAGES[selectedActivity.category].map((image, index) => (
              <Image
                key={image}
                src={image}
                alt={`${selectedActivity.gallery_title} ${index + 1}`}
                width={640}
                height={480}
                sizes="(max-width: 768px) 50vw, 320px"
                className="aspect-4/3 w-full rounded-sm bg-paper object-cover"
              />
            ))}
          </div>
        </Dialog>
      ) : null}
    </HomeSection>
  );
}
