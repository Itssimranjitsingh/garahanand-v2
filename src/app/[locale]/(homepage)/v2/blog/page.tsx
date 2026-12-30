import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { HomeFooter } from '@/components/v2/home/HomeFooter';
import { HomeNavbar } from '@/components/v2/home/HomeNavbar';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { PageIntro } from '@/components/v2/PageIntro';
import { Link } from '@/libs/I18nNavigation';
import { client } from '@/sanity/client';
import { readSanityImageAlt, urlForImage } from '@/sanity/image';
import { BLOG_POSTS_QUERY } from '@/sanity/queries';
import type { BlogPostListItem } from '@/sanity/types';

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

export const revalidate = 3600;

function dateLocaleForAppLocale(locale: string) {
  if (locale === 'hi') {
    return 'hi-IN';
  }
  if (locale === 'pa') {
    return 'pa-Guru-IN';
  }
  return 'en-GB';
}

function BlogPostRow(props: {
  post: BlogPostListItem;
  date: string;
  imageAlt: string;
  readLabel: string;
}) {
  const thumb = urlForImage(props.post.mainImage)
    ?.width(960)
    .height(640)
    .fit('crop')
    .url();

  return (
    <article className="group relative grid items-center gap-6 md:grid-cols-12 md:gap-12">
      {thumb ? (
        <Image
          alt={props.imageAlt}
          src={thumb}
          width={960}
          height={640}
          sizes="(max-width: 768px) 100vw, 470px"
          className="aspect-3/2 w-full rounded-sm object-cover md:col-span-5"
        />
      ) : null}
      <div className="md:col-span-7">
        <p className="text-lg text-slate">{props.date}</p>
        <h2 className="mt-1 font-display text-3xl leading-display md:text-4xl">
          <Link
            href={`/v2/blog/${props.post.slug}/`}
            className="after:absolute after:inset-0"
          >
            {props.post.title}
          </Link>
        </h2>
        {props.post.excerpt ? (
          <p className="mt-4 max-w-2xl text-lg text-charcoal/80">
            {props.post.excerpt}
          </p>
        ) : null}
        <p
          aria-hidden
          className="mt-4 text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-rust"
        >
          {props.readLabel}
        </p>
      </div>
    </article>
  );
}

export async function generateMetadata(
  props: BlogPageProps
): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'BlogPage',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function BlogPage(props: BlogPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'BlogPage',
  });

  const posts = await client.fetch<BlogPostListItem[]>(BLOG_POSTS_QUERY);
  const dateFormatter = new Intl.DateTimeFormat(
    dateLocaleForAppLocale(locale),
    {
      dateStyle: 'long',
    }
  );

  return (
    <div className="bg-slate">
      <HomeNavbar />
      <main>
        <PageIntro heading={t('heading')} intro={t('intro')} />
        <HomeSection tone="light">
          {posts.length === 0 ? (
            <p className="text-xl text-charcoal/80">{t('empty_message')}</p>
          ) : (
            <ul className="space-y-14 md:space-y-20">
              {posts.map((post) => (
                <li key={post._id}>
                  <BlogPostRow
                    post={post}
                    date={dateFormatter.format(new Date(post.publishedAt))}
                    imageAlt={
                      readSanityImageAlt(post.mainImage) ??
                      t('post_image_alt', { title: post.title })
                    }
                    readLabel={t('read_post')}
                  />
                </li>
              ))}
            </ul>
          )}
        </HomeSection>
      </main>
      <HomeFooter />
    </div>
  );
}
