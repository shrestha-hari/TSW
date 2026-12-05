import React from 'react'
import { Helmet } from 'react-helmet-async'
import { SITE_CONFIG } from '@/utils'

export interface SeoProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'profile' | 'article'
  schema?: Record<string, unknown> | Array<Record<string, unknown>>
  noindex?: boolean
}

export const Seo: React.FC<SeoProps> = ({
  title,
  description = SITE_CONFIG.description,
  image = `${SITE_CONFIG.url}/images/herbs/banner.webp`,
  url = SITE_CONFIG.url,
  type = 'website',
  schema,
  noindex = false,
}) => {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} | Premium Herbs & Herbal Products from Nepal`

  // Resolve absolute URL for canonical and image
  const canonicalUrl = url.startsWith('http')
    ? url
    : `${SITE_CONFIG.url}${url.startsWith('/') ? url : `/${url}`}`

  const absoluteImageUrl = image.startsWith('http')
    ? image
    : `${SITE_CONFIG.url}${image.startsWith('.') ? image.slice(1) : image.startsWith('/') ? image : `/${image}`}`

  // Default organization schema
  const defaultOrganizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'Trikhande Swaraya',
    alternateName: ['Trikhande Swaraya Herbs', 'Trikhande Swaraya Nepal'],
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/herbs/banner.webp`,
    image: absoluteImageUrl,
    telephone: '9851068067 / 9861080943',
    email: 'shresthah987@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kathmandu',
      addressLocality: 'Kathmandu',
      addressRegion: 'Bagmati Province',
      postalCode: '44600',
      addressCountry: 'NP',
    },
    sameAs: [
      'https://www.youtube.com/@trikhandeswaraya',
      'https://www.facebook.com/trikhandeswaraya',
      'https://www.tiktok.com/@trikhandeswaraya',
      'https://www.instagram.com/trikhandeswaraya/',
      'https://github.com/trikhandeswaraya',
    ],
    priceRange: 'NPR 800 - NPR 120,000 per Kg',
    areaServed: ['Nepal'],
  }

  const combinedSchema = schema
    ? Array.isArray(schema)
      ? [defaultOrganizationSchema, ...schema]
      : [defaultOrganizationSchema, schema]
    : defaultOrganizationSchema

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_CONFIG.name} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImageUrl} />
      <meta property="og:image:alt" content={SITE_CONFIG.name} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@trikhandeswaraya" />
      <meta name="twitter:creator" content="@trikhandeswaraya" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImageUrl} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(combinedSchema)}
      </script>
    </Helmet>
  )
}

export default Seo
