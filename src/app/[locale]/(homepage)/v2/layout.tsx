import { setRequestLocale } from 'next-intl/server';

export default async function V2Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  return <div data-design="v2">{props.children}</div>;
}
