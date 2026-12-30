import { useLocale, useTranslations } from 'next-intl';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';
import { Link } from '@/libs/I18nNavigation';
import type { Announcement } from '@/sanity/types';
import { getDateLocale } from '@/utils/Helpers';

function AnnouncementRow(props: { announcement: Announcement; date: string }) {
  const t = useTranslations('HomeAnnouncements');
  const { title, message, link, publishedAt } = props.announcement;

  return (
    <article className="group relative grid gap-x-10 gap-y-2 border-t border-charcoal/15 py-8 md:grid-cols-[14rem_1fr] md:py-10">
      <time dateTime={publishedAt} className="text-lg text-rust">
        {props.date}
      </time>
      <div>
        <h3 className="font-display text-3xl leading-display">
          {link ? (
            <Link href={link} className="after:absolute after:inset-0">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {message ? (
          <p className="mt-3 max-w-3xl text-lg whitespace-pre-line text-charcoal/80">
            {message}
          </p>
        ) : null}
        {link ? (
          <p
            aria-hidden
            className="mt-4 text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-rust"
          >
            {t('read_more')}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function HomeAnnouncements(props: { announcements: Announcement[] }) {
  const locale = useLocale();
  const t = useTranslations('HomeAnnouncements');
  // Announcement dates have no time, so they are read and formatted in UTC to keep the day unchanged.
  const dateFormatter = new Intl.DateTimeFormat(getDateLocale(locale), {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <HomeSection id="announcements" tone="light">
      <SectionHeading tone="light" eyebrow={t('eyebrow')} title={t('title')} />
      <ul>
        {props.announcements.map((announcement) => (
          <li key={announcement._id}>
            <AnnouncementRow
              announcement={announcement}
              date={dateFormatter.format(new Date(announcement.publishedAt))}
            />
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
