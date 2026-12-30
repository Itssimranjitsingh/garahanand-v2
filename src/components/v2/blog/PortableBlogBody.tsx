import type { PortableTextComponents } from 'next-sanity';
import { PortableText } from 'next-sanity';
import type { BlogPostDetail } from '@/sanity/types';

const components: PortableTextComponents = {
  block: {
    normal: (props) => (
      <p className="mb-6 text-xl leading-[1.8] text-charcoal/85">
        {props.children}
      </p>
    ),
    h2: (props) => (
      <h2 className="mt-12 mb-5 font-display text-4xl leading-display text-charcoal">
        {props.children}
      </h2>
    ),
    h3: (props) => (
      <h3 className="mt-10 mb-4 font-display text-3xl leading-display text-charcoal">
        {props.children}
      </h3>
    ),
    blockquote: (props) => (
      <blockquote className="my-10 border-l border-rust/50 pl-6 font-display text-2xl leading-[1.65] text-charcoal italic">
        {props.children}
      </blockquote>
    ),
  },
  marks: {
    link: (props) => {
      const hrefRaw = props.value?.href;
      const href = typeof hrefRaw === 'string' ? hrefRaw : '#';
      const external = /^https?:\/\//u.test(href);
      return (
        <a
          href={href}
          className="text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 hover:text-charcoal"
          {...(external
            ? { rel: 'noreferrer noopener', target: '_blank' }
            : {})}
        >
          {props.children}
        </a>
      );
    },
  },
  list: {
    bullet: (props) => (
      <ul className="mb-6 ml-6 list-disc space-y-2 text-xl leading-[1.8] text-charcoal/85">
        {props.children}
      </ul>
    ),
    number: (props) => (
      <ol className="mb-6 ml-6 list-decimal space-y-2 text-xl leading-[1.8] text-charcoal/85">
        {props.children}
      </ol>
    ),
  },
};

/**
 * Renders Sanity portable text for blog posts with site-appropriate typography.
 *
 * @param props Portable text blocks from Sanity.
 * @returns Portable text rendered as HTML.
 */
export function PortableBlogBody(props: { value: BlogPostDetail['body'] }) {
  return <PortableText components={components} value={props.value} />;
}
