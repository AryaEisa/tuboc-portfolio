import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://tuboc.se';
const SITE_NAME = 'TUBOC';
const DEFAULT_IMAGE = 'https://tuboc.se/og-image.jpg?v=1';

const routeMeta = {
  '/': {
    title: 'TUBOC - Platsen där idéer möter kompetens',
    description:
      'Bygg team, hitta talang och väx din startup med TUBOC. Kvalitetsgranskade profiler, säkra avtal och stöd hela vägen.',
  },
  '/om-oss': {
    title: 'Om oss | TUBOC',
    description:
      'Lär känna teamet bakom TUBOC, vår värdegrund och hur vi bygger en trygg och kvalitetsstyrd kompetensportal.',
  },
  '/faq': {
    title: 'Vanliga frågor (FAQ) | TUBOC',
    description:
      'Svar på vanliga frågor om medlemskap, verifiering, samarbete, trygghet och hur TUBOC fungerar i praktiken.',
  },
  '/ansok': {
    title: 'Ansök Samarbetspartner | TUBOC',
    description:
      'Ansök om partnerskap med TUBOC. Vi samarbetar med inkubatorer, science parks, utbildningsaktörer och organisationer.',
  },
  '/var-tjanst': {
    title: 'Vår tjänst | TUBOC',
    description:
      'Se hur TUBOC fungerar steg för steg: registrering, granskning, matchning och stöd för säkra och hållbara samarbeten.',
  },
  '/kontakt': {
    title: 'Kontakt | TUBOC',
    description:
      'Kontakta TUBOC för frågor, partnerdialog eller intresseanmälan. Vi återkopplar normalt inom 1-2 arbetsdagar.',
  },
};

function normalizePath(pathname) {
  if (!pathname) return '/';
  if (pathname === '/') return pathname;
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function SeoHead() {
  const { pathname } = useLocation();
  const normalizedPath = normalizePath(pathname);
  const meta = routeMeta[normalizedPath] || routeMeta['/'];
  const canonical = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  return (
    <Helmet prioritizeSeoTags>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta property="og:image:secure_url" content={DEFAULT_IMAGE} />
      <meta property="og:image:type" content="image/jpeg" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />
      <meta name="twitter:image:alt" content="TUBOC - Platsen där idéer möter kompetens" />
    </Helmet>
  );
}
