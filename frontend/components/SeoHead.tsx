'use client';

import { useEffect, useState } from 'react';
import Head from 'next/head';
import { seoActions, SeoSettings } from '@/lib/actions/seoActions';

export default function SeoHead() {
  const [seo, setSeo] = useState<SeoSettings | null>(null);

  useEffect(() => {
    const loadSeo = async () => {
      try {
        const data = await seoActions.get();
        setSeo(data);
      } catch (error) {
        console.error('Error loading SEO settings:', error);
      }
    };

    loadSeo();
  }, []);

  if (!seo) {
    // Valores por defecto mientras carga
    return (
      <head>
        <title>Football Store - Official Team Merchandise</title>
        <meta name="description" content="Official merchandise store for your favorite football team" />
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
    );
  }

  return (
    <head>
      {/* Basic Meta Tags */}
      <title>{seo.siteTitle}</title>
      <meta name="description" content={seo.siteDescription} />
      {seo.siteKeywords.length > 0 && (
        <meta name="keywords" content={seo.siteKeywords.join(', ')} />
      )}
      <meta name="robots" content={seo.robots} />
      <meta name="language" content={seo.language} />
      <meta name="geo.region" content={seo.region} />

      {/* Favicon */}
      <link rel="icon" href="/images/logo.png" type="image/png" />
      <link rel="apple-touch-icon" href="/images/logo.png" />

      {/* Open Graph Meta Tags */}
      <meta property="og:site_name" content={seo.siteName} />
      <meta property="og:title" content={seo.siteTitle} />
      <meta property="og:description" content={seo.siteDescription} />
      <meta property="og:type" content={seo.ogType} />
      {seo.ogImage && <meta property="og:image" content={seo.ogImage} />}
      <meta property="og:locale" content={`${seo.language}_${seo.region}`} />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={seo.twitterCard} />
      <meta name="twitter:title" content={seo.siteTitle} />
      <meta name="twitter:description" content={seo.siteDescription} />
      {seo.ogImage && <meta name="twitter:image" content={seo.ogImage} />}
      {seo.twitterSite && <meta name="twitter:site" content={seo.twitterSite} />}
      {seo.twitterCreator && <meta name="twitter:creator" content={seo.twitterCreator} />}

      {/* Verification Tags */}
      {seo.googleSiteVerification && (
        <meta name="google-site-verification" content={seo.googleSiteVerification} />
      )}
      {seo.bingSiteVerification && (
        <meta name="msvalidate.01" content={seo.bingSiteVerification} />
      )}

      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Schema.org structured data */}
      {seo.organizationType && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': seo.organizationType,
              name: seo.siteName,
              description: seo.siteDescription,
              url: typeof window !== 'undefined' ? window.location.origin : '',
              ...(seo.contactEmail && { email: seo.contactEmail }),
              ...(seo.contactPhone && { telephone: seo.contactPhone }),
              ...(seo.address && {
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: seo.address.street,
                  addressLocality: seo.address.city,
                  addressRegion: seo.address.state,
                  postalCode: seo.address.zipCode,
                  addressCountry: seo.address.country,
                },
              }),
            }),
          }}
        />
      )}
    </head>
  );
}
