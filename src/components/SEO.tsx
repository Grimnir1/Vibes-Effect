import { Helmet } from 'react-helmet-async';
import { SITE } from '../lib/siteMeta';
import { canonicalUrl } from '../lib/seoMeta';
import type { PageMeta } from '../lib/seoMeta';

interface SEOProps {
  /** Entry from `PAGE_META`. Supplies title, description, canonical path, and indexability. */
  meta?: PageMeta;
  /** Overrides, used only when a page needs to differ from its `PAGE_META` entry. */
  title?: string;
  description?: string;
  keywords?: string;
  /** Route path, e.g. `/photography`. Used to build the canonical URL. */
  path?: string;
  /** Absolute URL escape hatch. Ignored when a path is available. */
  url?: string;
  /** Absolute URL, or a root-relative path. Defaults to the studio logo. */
  image?: string;
  type?: string;
  /** One block, or several. Each is emitted as its own ld+json script. */
  structuredData?: Record<string, unknown> | ReadonlyArray<Record<string, unknown>>;
  /** Keep placeholder and private routes out of the index. */
  noindex?: boolean;
}

const SEO = ({
  meta,
  title,
  description,
  keywords,
  path,
  url,
  image,
  type = 'website',
  structuredData,
  noindex,
}: SEOProps) => {
  const pageTitle = meta?.title ?? title;
  const pageDescription = meta?.description ?? description ?? SITE.defaultDescription;
  const pagePath = meta?.path ?? path;

  const resolvedTitle = pageTitle
    ? `${pageTitle} | ${SITE.name}`
    : `${SITE.name} - Corporate Visual Storytelling & Professional Documentation`;

  const pageUrl = canonicalUrl(pagePath ?? url ?? '/');
  const pageImage = image
    ? /^https?:\/\//.test(image)
      ? image
      : new URL(image, SITE.url).toString()
    : SITE.logoUrl;
  const pageKeywords = keywords || SITE.defaultKeywords;
  const isNoindex = noindex ?? (meta ? !meta.indexable : false);
  // `follow` is kept alongside `noindex` so placeholder pages still pass link
  // equity through the navbar and footer while staying out of the index.
  const robots = isNoindex ? 'noindex, follow' : 'index, follow';

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{resolvedTitle}</title>
      <meta name="title" content={resolvedTitle} />
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="author" content={SITE.name} />
      <meta name="robots" content={robots} />

      {/* Canonical URL */}
      <link rel="canonical" href={pageUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_NG" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:site" content={SITE.twitterHandle} />
      <meta property="twitter:url" content={pageUrl} />
      <meta property="twitter:title" content={resolvedTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={pageImage} />

      {/* Structured Data */}
      {(Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : []).map(
        (block, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
          />
        ),
      )}
    </Helmet>
  );
};

export default SEO;
