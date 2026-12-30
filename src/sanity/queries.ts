import { defineQuery } from 'next-sanity';

export const BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    mainImage
  }
`);

export const BLOG_POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    mainImage,
    body
  }
`);

export const BLOG_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)].slug.current
`);

export const HOME_ANNOUNCEMENTS_QUERY = defineQuery(`
  *[
    _type == "announcement" &&
    isVisible != false &&
    (!defined(hideAfter) || dateTime(hideAfter) > dateTime(now()))
  ] | order(publishedAt desc, _createdAt desc) [0...3] {
    _id,
    publishedAt,
    link,
    ...coalesce(@[$locale], en) { title, message }
  }
`);
