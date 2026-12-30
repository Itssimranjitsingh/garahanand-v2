const TONES = {
  dark: 'bg-slate text-paper',
  light: 'bg-paper text-charcoal',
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
