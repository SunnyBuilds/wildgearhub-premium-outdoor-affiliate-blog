import { useEffect } from 'react';
interface SEOProps {
  title: string;
  description?: string;
}
/**
 * SEO component to handle document title and meta updates for the static site.
 * This is essential for search engines and social media crawlers.
 */
export function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    // Update Document Title
    document.title = title;
    // Update Meta Description
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
  return null;
}