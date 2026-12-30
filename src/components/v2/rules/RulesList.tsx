import { getMessages, getTranslations } from 'next-intl/server';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { RuleBody } from '@/components/v2/rules/RuleBody';

export async function RulesList() {
  const t = await getTranslations('RulesPage');
  const messages = await getMessages();
  const rules = messages.RulesPage.rules.map((_, index) => ({
    title: t(`rules.${index}.title`),
    body: t(`rules.${index}.body`),
  }));

  return (
    <HomeSection tone="light">
      <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-labelledby="rules-contents"
          className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] self-start overflow-y-auto lg:block"
        >
          <h2 id="rules-contents" className="font-display text-xl text-rust">
            {t('contents_heading')}
          </h2>
          <ol className="mt-3 ml-7 list-decimal text-base marker:text-rust">
            {rules.map((rule, index) => (
              <li key={rule.title}>
                <a
                  href={`#rule-${index + 1}`}
                  className="block py-1 leading-snug text-charcoal/80 transition-colors duration-300 hover:text-rust"
                >
                  {rule.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-14">
          {rules.map((rule, index) => (
            <section
              key={rule.title}
              id={`rule-${index + 1}`}
              className="scroll-mt-8"
            >
              <h2 className="mb-5 flex gap-3 font-display text-3xl leading-display text-charcoal md:text-4xl">
                <span className="text-rust lining-nums">{index + 1}.</span>
                {rule.title}
              </h2>
              <RuleBody body={rule.body} />
            </section>
          ))}
        </div>
      </div>
    </HomeSection>
  );
}
