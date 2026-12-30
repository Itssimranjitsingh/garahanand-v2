import type { SectionTone } from '@/components/v2/home/HomeSection';

/**
 * Heading block of a homepage section.
 *
 * @param props Heading text and tone. `isStacked` keeps the description below a title sized to fit one line, instead of beside it.
 * @returns The section header.
 */
export function SectionHeading(props: {
  tone: SectionTone;
  eyebrow?: string;
  title: string;
  description?: string;
  isStacked?: boolean;
}) {
  const isDark = props.tone === 'dark';

  return (
    <header
      className={`mb-10 grid gap-x-16 gap-y-5 md:mb-14 ${props.isStacked ? '' : 'lg:grid-cols-2 lg:items-end'}`}
    >
      <div>
        {props.eyebrow ? (
          <p
            className={`mb-2 font-display text-lg italic ${isDark ? 'text-gold-light' : 'text-rust'}`}
          >
            {props.eyebrow}
          </p>
        ) : null}
        <h2
          className={`font-display leading-display tracking-display text-balance md:text-5xl ${props.isStacked ? 'text-[clamp(1.375rem,7vw,2.25rem)]' : 'text-4xl'}`}
        >
          {props.title}
        </h2>
      </div>
      {props.description ? (
        <p
          className={`text-lg ${props.isStacked ? 'max-w-3xl' : 'max-w-xl'} ${isDark ? 'text-paper/75' : 'text-charcoal/80'}`}
        >
          {props.description}
        </p>
      ) : null}
    </header>
  );
}
