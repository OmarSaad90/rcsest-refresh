import { Helmet } from "react-helmet-async";

interface PageSEOProps {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
  type?: string;
  jsonLd?: Record<string, unknown>;
}

const SITE_NAME = "Rockwood Civil Solutions";
const SITE_URL = "https://rcsest.ca";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const PageSEO = ({
  title,
  description,
  keywords,
  canonical,
  type = "website",
  jsonLd,
}: PageSEOProps) => {
  const fullTitle = title === "Home"
    ? `${SITE_NAME} — Heavy Civil Construction Consulting Canada`
    : `${title} | ${SITE_NAME}`;

  const canonicalUrl = canonical || SITE_URL;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_CA" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Rockwood Civil Solutions" />
      {/* Business location. Service area is expressed as areaServed in JSON-LD,
          which is the signal Google actually reads for coverage. */}
      <meta name="geo.region" content="CA-ON" />
      <meta name="geo.placename" content="Ontario, Canada" />
      <meta name="geo.country" content="CA" />

      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};

export default PageSEO;
