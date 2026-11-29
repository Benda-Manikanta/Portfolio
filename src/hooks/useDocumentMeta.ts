import { useEffect } from 'react';
import { profileData } from '../data/profile';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

export function useDocumentMeta({ title, description, canonicalPath }: DocumentMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const basePublicUrl = (profileData.publicPortfolioUrl || '').replace(/\/$/, '');
    const normalizedPath = canonicalPath
      ? canonicalPath.startsWith('/')
        ? canonicalPath
        : `/${canonicalPath}`
      : '/';
    const resolvedCanonical =
      basePublicUrl
        ? normalizedPath === '/'
          ? `${basePublicUrl}/`
          : `${basePublicUrl}${normalizedPath}`
        : undefined;

    const setMeta = (selector: string, content: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    if (resolvedCanonical) {
      setMeta('meta[property="og:url"]', resolvedCanonical);
      setMeta('meta[name="twitter:url"]', resolvedCanonical);
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.setAttribute('href', resolvedCanonical);
      }
    }
  }, [title, description, canonicalPath]);
}
