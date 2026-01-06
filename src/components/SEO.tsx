import React from 'react';
import { Helmet } from 'react-helmet-async';
interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  article?: boolean;
  tags?: string[];
  slug?: string;
}
export function SEO({ title, description, image, article, tags, slug }: SEOProps) {
  const siteName = "WildGearHub";
  const baseUrl = "https://wildgearhub.com";
  const url = `${baseUrl}${slug ? `/${slug}` : ''}`;
  const defaultDescription = "Expert outdoor gear reviews and wilderness guides.";
  const finalDescription = description || defaultDescription;
  const finalImage = image || "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200";
  const schemaOrgJSONLD = article
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "url": url,
        "headline": title,
        "image": [finalImage],
        "datePublished": new Date().toISOString(),
        "author": {
          "@type": "Organization",
          "name": siteName
        },
        "description": finalDescription
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "url": url,
        "name": title,
        "description": finalDescription
      };
  return (
    <Helmet>
      <title>{`${title} | ${siteName}`}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={finalDescription} />
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:site_name" content={siteName} />
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
      {tags && <meta name="keywords" content={tags.join(', ')} />}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrgJSONLD)}
      </script>
    </Helmet>
  );
}