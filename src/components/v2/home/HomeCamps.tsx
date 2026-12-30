import { getMessages, getTranslations } from 'next-intl/server';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { SectionHeading } from '@/components/v2/home/SectionHeading';

type Camp = {
  name: string;
  detail: string;
};

const getCampKey = (camp: Camp) => `${camp.name}-${camp.detail}`;

function CampStrand(props: { camps: Camp[] }) {
  return (
    <span
      aria-hidden
      className="relative flex w-fit gap-2.5 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-rust/40"
    >
      {props.camps.map((camp) => (
        <span
          key={getCampKey(camp)}
          className="relative size-2 rounded-full bg-rust"
        />
      ))}
    </span>
  );
}

function CampYear(props: {
  year: string;
  count: string;
  camps: Camp[];
  isOpen: boolean;
}) {
  const names = [...new Set(props.camps.map((camp) => camp.name))];

  return (
    <details open={props.isOpen} className="group border-t border-charcoal/15">
      <summary className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-x-10 gap-y-3 py-6 transition-colors duration-300 hover:bg-charcoal/5 md:grid-cols-[7rem_minmax(0,1fr)_auto] md:py-7">
        <h3 className="font-display text-4xl leading-display text-rust lining-nums">
          {props.year}
        </h3>
        <div className="order-last col-span-full space-y-3 md:order-none md:col-span-1">
          <CampStrand camps={props.camps} />
          <p className="line-clamp-2 text-lg text-charcoal/80 group-open:hidden md:line-clamp-1">
            {names.join(' · ')}
          </p>
        </div>
        <p className="flex items-center gap-4 text-lg text-slate">
          {props.count}
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-4 stroke-rust transition-transform duration-300 group-open:rotate-45"
          >
            <path d="M8 1v14M1 8h14" />
          </svg>
        </p>
      </summary>
      <ul className="grid gap-x-10 gap-y-6 pt-2 pb-10 sm:grid-cols-2 md:pl-38 lg:grid-cols-3">
        {props.camps.map((camp) => (
          <li key={getCampKey(camp)}>
            <p className="font-display text-2xl leading-display">{camp.name}</p>
            <p className="mt-1 text-lg text-slate">{camp.detail}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

export async function HomeCamps() {
  const t = await getTranslations('HomeCamps');
  const messages = await getMessages();
  const years = messages.HomeCamps.years.map((entry, yearIndex) => ({
    year: t(`years.${yearIndex}.year`),
    camps: entry.camps.map((_, campIndex) => ({
      name: t(`years.${yearIndex}.camps.${campIndex}.name`),
      detail: t(`years.${yearIndex}.camps.${campIndex}.detail`),
    })),
  }));
  const total = years.reduce((sum, entry) => sum + entry.camps.length, 0);

  return (
    <HomeSection id="camps" tone="light">
      <SectionHeading
        tone="light"
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description', { count: total })}
      />

      {years.map((entry, index) => (
        <CampYear
          key={entry.year}
          year={entry.year}
          count={t('camp_count', { count: entry.camps.length })}
          camps={entry.camps}
          isOpen={index === 0}
        />
      ))}
    </HomeSection>
  );
}
