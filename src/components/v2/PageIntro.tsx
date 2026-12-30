import { HomeSection } from '@/components/v2/home/HomeSection';

/**
 * Opening section shared by the inner pages (blog, team, rules).
 *
 * @param props Page heading, intro and optional eyebrow.
 * @returns The page introduction.
 */
export function PageIntro(props: {
  eyebrow?: string;
  heading: string;
  intro: string;
}) {
  return (
    <>
      <HomeSection tone="aged">
        {props.eyebrow ? (
          <p className="mb-2 font-display text-lg text-rust italic [font-synthesis-style:none]">
            {props.eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-display tracking-display text-balance">
          {props.heading}
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-charcoal/80">{props.intro}</p>
      </HomeSection>
      <div aria-hidden className="illuminated-band" />
    </>
  );
}
