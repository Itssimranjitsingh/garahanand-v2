import type { SectionTone } from '@/components/v2/home/HomeSection';

export function SectionHeading(props: {
  tone: SectionTone;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const isDark = props.tone === 'dark';

  return (
    <header className="mb-10 grid gap-x-16 gap-y-5 md:mb-14 lg:grid-cols-2 lg:items-end">
      <div>
        <p
          className={`mb-2 font-display text-lg italic ${isDark ? 'text-gold-light' : 'text-rust'}`}
        >
          {props.eyebrow}
        </p>
        <h2 className="font-display text-4xl leading-display tracking-display text-balance md:text-5xl">
          {props.title}
        </h2>
      </div>
      {props.description ? (
        <p
          className={`max-w-xl text-lg ${isDark ? 'text-paper/75' : 'text-charcoal/80'}`}
        >
          {props.description}
        </p>
      ) : null}
    </header>
  );
}
