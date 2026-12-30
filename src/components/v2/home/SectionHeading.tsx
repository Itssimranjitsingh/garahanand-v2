/**
 * Heading block of a homepage section.
 *
 * @param props Heading text. `isStacked` keeps the description below a title sized to fit one line, instead of beside it.
 * @returns The section header.
 */
export function SectionHeading(props: {
  eyebrow?: string;
  title: string;
  description?: string;
  isStacked?: boolean;
}) {
  return (
    <header
      className={`mb-10 grid gap-x-16 gap-y-5 md:mb-14 ${props.isStacked ? '' : 'lg:grid-cols-2 lg:items-end'}`}
    >
      <div>
        {props.eyebrow ? (
          <p className="mb-2 font-display text-lg text-rust italic">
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
          className={`text-lg text-charcoal/80 ${props.isStacked ? 'max-w-3xl' : 'max-w-xl'}`}
        >
          {props.description}
        </p>
      ) : null}
    </header>
  );
}
