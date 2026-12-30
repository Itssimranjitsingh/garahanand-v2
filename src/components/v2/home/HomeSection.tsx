const TONES = {
  dark: 'bg-primary text-cream',
  light: 'bg-sand text-pine',
};

export type SectionTone = keyof typeof TONES;

export function HomeSection(props: {
  tone: SectionTone;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={props.id}
      className={`py-16 md:py-24 lg:py-28 ${TONES[props.tone]}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {props.children}
      </div>
    </section>
  );
}
