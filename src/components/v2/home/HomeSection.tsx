const TONES = {
  light: 'bg-paper',
  aged: 'bg-paper-aged',
};

export function HomeSection(props: {
  tone: keyof typeof TONES;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={props.id}
      className={`aged-paper ruled-margins py-16 text-charcoal md:py-24 lg:py-28 ${TONES[props.tone]}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {props.children}
      </div>
    </section>
  );
}
