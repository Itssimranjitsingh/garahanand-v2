import { useTranslations } from 'next-intl';
import type { SectionTone } from '@/components/v2/home/HomeSection';

/**
 * What a student can learn: Larivaar, Gurbani writing and Gurbani reading.
 *
 * @param props Tone of the section it sits in.
 * @returns The list of topics.
 */
export function LearnTopics(props: { tone: SectionTone }) {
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
          <dd
            className={`mt-2 text-lg ${props.tone === 'dark' ? 'text-paper/75' : 'text-charcoal/80'}`}
          >
            {topic.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}
