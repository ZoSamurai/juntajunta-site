/**
 * Constantes e utilitários compartilhados do site JuntaJunta.
 */

export const SITE = {
  name: 'JuntaJunta',
  origin: 'https://zosamurai.github.io',
  basePath: '/juntajunta-site',
  url: 'https://zosamurai.github.io/juntajunta-site',
  locale: 'pt_BR',
  author: 'Gabriel de Paula',
  email: 'juntajunta.app@gmail.com',
  packageId: 'com.zosamurai.juntajunta',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.zosamurai.juntajunta',
  issuesUrl: 'https://github.com/ZoSamurai/juntajunta-site/issues',
  linkedinUrl: 'https://www.linkedin.com/in/gabriel-victorc/',
  feedbackFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeYxeJqUbAwwn_LHAmnUdRenmovJgC-giESqH7mXcvfRXS9Lw/viewform',
  bugFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfxEfR1uGxZHHB2LRZ3Dyetps8YJxG0C4h92mCtw02scII0Ug/viewform',
  defaultOgImage: '/assets/img/juju-icon.png',
  priceCompleto: 'R$ 69,90',
} as const;

/**
 * Monta um caminho absoluto respeitando o `base` do Astro (`/juntajunta-site`).
 * `url('privacidade.html')` -> `/juntajunta-site/privacidade.html`
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\.?\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** URL absoluta (com domínio) para canonical, OpenGraph e JSON-LD. */
export function absoluteUrl(path = ''): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  const withoutBase = clean.startsWith('juntajunta-site')
    ? clean.slice('juntajunta-site'.length).replace(/^\/+/, '')
    : clean;
  return withoutBase ? `${SITE.url}/${withoutBase}` : `${SITE.url}/`;
}

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDatePtBR(date: Date): string {
  return dateFormatter.format(date);
}

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
