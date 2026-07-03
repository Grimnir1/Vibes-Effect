import { Helmet } from 'react-helmet-async';
import { SITE } from '../lib/siteMeta';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  url?: string;
  image?: string;
  type?: string;
  structuredData?: Record<string, unknown>;
}

const SEO = ({ 
  title, 
  description, 
  keywords, 
  url,
  image, 
  type = 'website',
  structuredData 
}: SEOProps) => {
  const siteUrl = SITE.url;
  const defaultImage = SITE.logoUrl;
  const defaultDescription = SITE.defaultDescription;
  
  const pageTitle = title
    ? `${title} | ${SITE.name}`
    : `${SITE.name} - Corporate Visual Storytelling & Professional Documentation`;
  
  const pageDescription = description || defaultDescription;
  const pageImage = image ? `${siteUrl}${image}` : defaultImage;
  const pageUrl = url ? `${siteUrl}${url}` : siteUrl;
  const pageKeywords = keywords || SITE.defaultKeywords;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="title" content={pageTitle} />
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="author" content="Vibes Effect Media" />
      <meta name="robots" content="index, follow" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={pageUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:site_name" content="Vibes Effect Media" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={pageUrl} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={pageImage} />
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
    </Helmet>
  );
};

export default SEO;
