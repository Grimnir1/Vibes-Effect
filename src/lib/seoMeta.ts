import { SITE } from './siteMeta';

/**
 * Page metadata, one entry per route declared in `src/App.tsx`.
 *
 * This is the source of truth for titles and descriptions. `public/sitemap.xml`
 * mirrors the `indexable` entries here, so add or change a route in both places.
 */
export type PageMeta = {
  /** Route path, exactly as declared in `src/App.tsx`. */
  path: string;
  /** Page title, without the "| Vibes Effect Media" suffix that `<SEO />` adds. */
  title: string;
  /** Target length is 150 to 160 characters so search results don't truncate it. */
  description: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  /**
   * Placeholder routes are kept out of the sitemap and marked `noindex` until
   * they carry real content. An indexed stub is worse than no page at all.
   */
  indexable: boolean;
};

export const PAGE_META = {
  home: {
    path: '/',
    title: 'Corporate Event Media, Handled by One Team',
    description:
      'Corporate event media handled by one team. We cover conferences, summits, and corporate events across Nigeria with video, photography, and headshots.',
    changefreq: 'weekly',
    priority: '1.0',
    indexable: true,
  },
  videoProduction: {
    path: '/video-production',
    title: 'Corporate Video Production',
    description:
      'Corporate video production in Abuja and nationwide. Brand films, conference recaps, testimonials, and interviews, planned and delivered end to end.',
    changefreq: 'monthly',
    priority: '0.9',
    indexable: true,
  },
  photography: {
    path: '/photography',
    title: 'Corporate Event Photography',
    description:
      'Corporate event photography for conferences, galas, award nights, and retreats across Nigeria. Candid and planned coverage, delivered within five days.',
    changefreq: 'monthly',
    priority: '0.9',
    indexable: true,
  },
  headshots: {
    path: '/headshots',
    title: 'Event Headshots',
    description:
      'On-site event headshots for conferences, trade shows, and association meetings. A professional booth, guided posing, and same-day delivery of edited images.',
    changefreq: 'monthly',
    priority: '0.9',
    indexable: true,
  },
  about: {
    path: '/about',
    title: 'About',
    description:
      'Meet Atunlese Edward and the team behind Vibes Effect Media, a Nigerian studio documenting corporate events, conferences, and brand stories.',
    changefreq: 'monthly',
    priority: '0.8',
    indexable: true,
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description:
      'Tell Vibes Effect Media about your next event, campaign, or storytelling project. We reply with thoughtful next steps for your project.',
    changefreq: 'monthly',
    priority: '0.8',
    indexable: true,
  },
  whyChooseUs: {
    path: '/why-chose-us',
    title: 'Why Choose Vibes Effect Media',
    description:
      'Twelve reasons associations, nonprofits, and companies choose Vibes Effect Media to document their conferences and corporate events across Nigeria.',
    changefreq: 'monthly',
    priority: '0.7',
    indexable: true,
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions',
    description:
      'Answers on coverage, travel, turnaround times, RAW files, and how to book Vibes Effect Media for your conference or corporate event.',
    changefreq: 'monthly',
    priority: '0.7',
    indexable: true,
  },
  reviews: {
    path: '/reviews',
    title: 'Client Reviews',
    description:
      'What clients say about working with Vibes Effect Media, from corporate retreats and conferences to foundation documentaries.',
    changefreq: 'monthly',
    priority: '0.6',
    indexable: true,
  },
  blog: {
    path: '/blog',
    title: 'Blog',
    description: 'Notes, ideas, and recent work from the Vibes Effect Media team.',
    changefreq: 'monthly',
    priority: '0.5',
    indexable: false,
  },
  clients: {
    path: '/clients',
    title: 'Clients',
    description: 'The brands and organizations Vibes Effect Media partners with.',
    changefreq: 'monthly',
    priority: '0.5',
    indexable: false,
  },
} as const satisfies Record<string, PageMeta>;

/** Routes that belong in `public/sitemap.xml`, in descending priority order. */
export const INDEXABLE_PAGES = Object.values(PAGE_META).filter((page) => page.indexable);

/** Absolute canonical URL for a route path. */
export function canonicalUrl(path: string) {
  return new URL(path, SITE.url).toString();
}
