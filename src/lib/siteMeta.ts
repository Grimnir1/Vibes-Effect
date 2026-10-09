export const SITE = {
  name: 'Vibes Effect Media',
  url: 'https://www.vibeseffectmedia.com',
  logoUrl: 'https://www.vibeseffectmedia.com/logo.png',
  defaultDescription:
    "Vibes Effect Media specializes in professional corporate visual storytelling and documentation. We provide comprehensive coverage for corporate events, training programs, CSR initiatives, brand storytelling, and project documentation across Nigeria and beyond.",
  defaultKeywords:
    'corporate events Nigeria, training documentation, CSR storytelling, corporate branding, project documentation, business event coverage, corporate photography, executive portraits, impact documentation, corporate storytelling, board meetings, AGM coverage, product launches, capacity building, visual reporting, brand communication, workplace culture, project milestones, stakeholder engagement, corporate visual content',
  contactPhone: '+234 814 198 4085',
  contactEmail: 'business.vibeseffectmedia@gmail.com',
  addressLocality: 'Abuja',
  addressRegion: 'FCT',
  twitterHandle: '@vibes_effects',
  openingHours: {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  socialProfiles: [
    'https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k',
    'https://www.linkedin.com/company/vibes-effect-media/',
    'https://x.com/vibes_effects',
  ],
} as const;

const serviceCatalog = [
  {
    name: 'Corporate Events & Conferences',
    description:
      'Professional coverage of board meetings, summits, AGMs, product launches, and corporate conferences with same-day teasers.',
  },
  {
    name: 'Training & Capacity-Building Programs',
    description: 'Professional training and capacity-building programs for organizations and individuals',
  },
  {
    name: 'CSR & Impact Storytelling',
    description: 'Professional CSR and impact storytelling services for organizations and individuals',
  },
  {
    name: 'Corporate Headshots',
    description: 'Professional corporate headshot photography',
  },
  {
    name: 'Event Photography',
    description: 'Corporate and social event photography coverage',
  },
] as const;

export function createProfessionalServiceStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    image: SITE.logoUrl,
    description:
      "Nigeria's premier corporate visual documentation partner, specializing in professional coverage of corporate events, training programs, CSR initiatives, and brand storytelling.",
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.addressLocality,
      addressRegion: SITE.addressRegion,
      addressCountry: 'Nigeria',
    },
    url: SITE.url,
    telephone: SITE.contactPhone,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      ...SITE.openingHours,
    },
    sameAs: [...SITE.socialProfiles],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Corporate Visual Services',
      itemListElement: serviceCatalog.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
      })),
    },
  };
}

export function createAboutPageStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    mainEntity: {
      '@type': 'Organization',
      name: SITE.name,
      description:
        'Professional corporate visual storytelling and documentation service provider, specializing in corporate events, training programs, CSR initiatives, brand storytelling, and project documentation across Nigeria.',
      foundingDate: '2020',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Nigeria',
      },
      url: SITE.url,
      logo: SITE.logoUrl,
      slogan: 'Transforming Corporate Narratives Through Visual Excellence',
      makesOffer: [
        'Corporate Events & Conferences Coverage',
        'Training & Capacity-Building Documentation',
        'CSR & Impact Storytelling',
        'Corporate Branding & Communication',
        'Project Documentation & Reporting',
      ],
      areaServed: 'Nigeria',
      knowsAbout: [
        'Corporate Photography',
        'Event Documentation',
        'Brand Storytelling',
        'Impact Documentation',
        'Corporate Communication',
      ],
    },
  };
}

/**
 * Builds FAQPage structured data from the same { title, description } pair each
 * page already renders, so the markup and the schema can never drift apart.
 */
export function createFaqStructuredData(
  items: ReadonlyArray<{ title: string; description: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.description,
      },
    })),
  };
}