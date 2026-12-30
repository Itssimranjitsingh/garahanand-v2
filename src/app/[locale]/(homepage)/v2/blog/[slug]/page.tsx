import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableBlogBody } from '@/components/v2/blog/PortableBlogBody';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { Link } from '@/libs/I18nNavigation';
import { routing } from '@/libs/I18nRouting';
import { client } from '@/sanity/client';
import { readSanityImageAlt, urlForImage } from '@/sanity/image';
import { BLOG_POST_BY_SLUG_QUERY, BLOG_SLUGS_QUERY } from '@/sanity/queries';
import type { BlogPostDetail } from '@/sanity/types';

type BlogPostPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const revalidate = 3600;
export const dynamicParams = true;

function dateLocaleForAppLocale(locale: string) {
  if (locale === 'hi') {
    return 'hi-IN';
  }
  if (locale === 'pa') {
    return 'pa-Guru-IN';
  }
  return 'en-GB';
}

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(BLOG_SLUGS_QUERY);
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata(
  props: BlogPostPageProps
): Promise<Metadata> {
  const { locale, slug } = await props.params;
  const post = await client.fetch<BlogPostDetail | null>(
    BLOG_POST_BY_SLUG_QUERY,
    {
      slug,
    }
  );

  if (!post) {
    const t = await getTranslations({
      locale,
      namespace: 'BlogSlugPage',
    });
    return {
      title: t('not_found_title'),
      description: t('not_found_description'),
    };
  }

  return {
    title: post.title,
    description: post.excerpt ?? post.title,
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { locale, slug } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'BlogSlugPage',
  });

  const post = await client.fetch<BlogPostDetail | null>(
    BLOG_POST_BY_SLUG_QUERY,
    {
      slug,
    }
  );

  if (!post) {
    notFound();
  }

  const dateFormatter = new Intl.DateTimeFormat(
    dateLocaleForAppLocale(locale),
    {
      dateStyle: 'long',
    }
  );

  const hero = urlForImage(post.mainImage)
    ?.width(1200)
    .height(630)
    .fit('crop')
    .url();
  const imageAlt =
    readSanityImageAlt(post.mainImage) ??
    t('hero_image_alt', { title: post.title });

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <article>
          <header className="px-5 py-14 text-paper sm:px-8 md:py-20">
            <div className="mx-auto max-w-3xl">
              <Link
                href="/v2/blog/"
                className="inline-block py-2 text-lg text-gold-light transition-colors duration-300 hover:text-paper"
              >
                {t('back_to_blog')}
              </Link>
              <h1 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4rem)] leading-display tracking-display text-balance">
                {post.title}
              </h1>
              {post.excerpt ? (
                <p className="mt-6 text-xl text-paper/80">{post.excerpt}</p>
              ) : null}
              <p className="mt-6 text-lg text-gold-light">
                {dateFormatter.format(new Date(post.publishedAt))}
              </p>
            </div>
          </header>

          <div className="bg-paper px-5 py-14 text-charcoal sm:px-8 md:py-20">
            {hero ? (
              <Image
                alt={imageAlt}
                height={630}
                preload
                src={hero}
                width={1200}
                sizes="(max-width: 1024px) 100vw, 60rem"
                className="mx-auto mb-12 h-auto w-full max-w-5xl rounded-sm md:mb-16"
              />
            ) : null}
            <div className="mx-auto max-w-3xl">
              <PortableBlogBody value={post.body} />
            </div>
          </div>
        </article>
      </main>
      <HomeFooter />
    </div>
  );
}
