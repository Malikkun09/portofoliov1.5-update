import NextHead from 'next/head';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import profile from '@src/constants/profile';

const SITE_URL = profile.siteUrl;
const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png`;

const getSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  jobTitle: 'Web Developer & PPLG Student',
  url: SITE_URL,
  email: profile.emailHref,
  image: DEFAULT_OG_IMAGE,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cimahi',
    addressCountry: 'ID',
  },
  sameAs: [
    profile.githubHref,
    profile.linkedinHref,
    // [CEK MANUAL]: Pastikan akun Instagram & Dev.to berikut masih aktif.
    'https://instagram.com/malikajasih',
    'https://dev.to/malikkun09',
  ],
  alumniOf: [{ '@type': 'EducationalOrganization', name: 'SMK Informatika Fithrah Insani' }],
});

function CustomHead({ title = '', description, keywords, ogImage = DEFAULT_OG_IMAGE }) {
  const router = useRouter();
  const path = (router.asPath || '/').split('?')[0].split('#')[0];
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
  const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

  return (
    <NextHead>
      {/* General Meta Tags */}
      <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      <meta name="robots" content={process.env.NODE_ENV !== 'development' ? 'index,follow' : 'noindex,nofollow'} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta key="description" name="description" content={description} />
      <meta name="keywords" content={keywords && keywords.length ? keywords.join(', ') : keywords} />
      <meta name="author" content={profile.fullName} />
      <meta name="referrer" content="strict-origin-when-cross-origin" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="geo.region" content="ID-JB" />

      {/* Canonical and Title */}
      <link rel="canonical" href={canonical} />
      <title key="title">{title}</title>

      {/* Open Graph Meta Tags (WhatsApp, LinkedIn, DM Previews) */}
      <meta key="og:site_name" property="og:site_name" content={`${profile.displayName} — Portfolio`} />
      <meta key="og:locale" property="og:locale" content="en_US" />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={canonical} />
      <meta key="og:image" property="og:image" content={resolvedOgImage} />
      <meta key="og:image:secure_url" property="og:image:secure_url" content={resolvedOgImage} />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />
      <meta key="og:image:alt" property="og:image:alt" content={title} />

      {/* Twitter Cards */}
      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={resolvedOgImage} />

      {/* Favicons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#333333" />
      <meta name="msapplication-TileColor" content="#f0f4f1" />
      <meta name="theme-color" content="#f0f4f1" />

      {/* Schema */}
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getSchema()) }} />
    </NextHead>
  );
}

CustomHead.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  keywords: PropTypes.arrayOf(PropTypes.string),
  ogImage: PropTypes.string,
};

CustomHead.defaultProps = {
  keywords: [],
  ogImage: DEFAULT_OG_IMAGE,
};

export default CustomHead;
