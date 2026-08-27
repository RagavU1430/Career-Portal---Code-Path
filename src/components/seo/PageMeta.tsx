// ==============================================================================
// CODEPATH Phase 4: PageMeta
// Reusable SEO metadata component using react-helmet-async.
// Adds title, description, and Open Graph tags to each route.
// ==============================================================================

import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'CODEPATH';
const DEFAULT_DESCRIPTION =
  'CODEPATH is a structured learning portal for aspiring developers. Master programming fundamentals, DSA, OOP, SQL, AI/ML, and more — with English and Tamil video tutorials.';
const DEFAULT_OG_IMAGE = 'https://codepath.dev/og-cover.png'; // Update with actual hosted URL

interface PageMetaProps {
  /** Page title (appended with " | CODEPATH") */
  title: string;
  /** Meta description for this page */
  description?: string;
  /** Open Graph title (defaults to title) */
  ogTitle?: string;
  /** Open Graph description (defaults to description) */
  ogDescription?: string;
  /** Canonical URL for this page */
  canonical?: string;
}

export const PageMeta: React.FC<PageMetaProps> = ({
  title,
  description = DEFAULT_DESCRIPTION,
  ogTitle,
  ogDescription,
  canonical,
}) => {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const resolvedOgTitle = ogTitle ?? fullTitle;
  const resolvedOgDesc = ogDescription ?? description;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={resolvedOgTitle} />
      <meta property="og:description" content={resolvedOgDesc} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedOgTitle} />
      <meta name="twitter:description" content={resolvedOgDesc} />

      {/* Canonical */}
      {canonical && <link rel="canonical" href={canonical} />}
    </Helmet>
  );
};
