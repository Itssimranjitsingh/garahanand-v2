import { useTranslations } from 'next-intl';

/**
 * What a student can learn: Larivaar, Gurbani writing and Gurbani reading.
 *
 * @returns The list of topics.
 */
export function LearnTopics() {
  const t = useTranslations('LearnPage');
  const topics = [
    { title: t('topics.0.title'), description: t('topics.0.description') },
    { title: t('topics.1.title'), description: t('topics.1.description') },
    { title: t('topics.2.title'), description: t('topics.2.description') },
  ];

  return (
    <dl className="grid gap-8 md:grid-cols-3 md:gap-12">
      {topics.map((topic) => (
        <div key={topic.title}>
          <dt className="font-display text-2xl leading-snug font-medium">
            {topic.title}
          </dt>
          <dd className="mt-2 text-lg text-charcoal/80">{topic.description}</dd>
        </div>
      ))}
    </dl>
  );
}
