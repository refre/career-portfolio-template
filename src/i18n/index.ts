// Langues du site : l'anglais est à la racine (/), le français sous /fr/.
export const locales = ['en', 'fr'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

export const languageNames: Record<Lang, string> = { en: 'English', fr: 'Français' };
export const htmlLocale: Record<Lang, string> = { en: 'en_US', fr: 'fr_BE' };

export function getLang(locale?: string): Lang {
  return locale === 'fr' ? 'fr' : 'en';
}

/** Préfixe une adresse interne avec la langue : localePath('fr', '/blog/') -> '/fr/blog/' */
export function localePath(lang: Lang, path = '/'): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/fr${clean === '/' ? '/' : clean}`;
}

/** Adresse de la même page dans l'autre langue : /blog/ <-> /fr/blog/ */
export function switchPath(pathname: string, to: Lang): string {
  const bare = pathname.replace(/^\/fr(?=\/|$)/, '') || '/';
  return localePath(to, bare);
}

/** Ajoute des données françaises par-dessus les données anglaises (par position dans la liste). */
export function mergeList<T extends object>(base: T[], overrides: Partial<T>[] | undefined): T[] {
  return base.map((item, i) => ({ ...item, ...(overrides?.[i] ?? {}) }));
}
