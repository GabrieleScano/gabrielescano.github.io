import { ui, defaultLang, languages, type Lang } from './ui';

export const langs = Object.keys(languages) as Lang[];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (langs as string[]).includes(value);
}

export function getLang(astroCurrentLocale: string | undefined): Lang {
  return isLang(astroCurrentLocale) ? astroCurrentLocale : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** '' for English (unprefixed root), '/es' or '/it' otherwise. Prepend to any internal path. */
export function localeBase(lang: Lang): string {
  return lang === defaultLang ? '' : `/${lang}`;
}

const localePrefix = new RegExp(
  `^/(${langs.filter((l) => l !== defaultLang).join('|')})(/|$)`,
);

/** Maps the current URL to its equivalent path in another locale, for the language switcher. */
export function switchLocalePath(pathname: string, targetLang: Lang): string {
  const unprefixed = pathname.replace(localePrefix, '/');
  if (targetLang === defaultLang) return unprefixed;
  return unprefixed === '/' ? `/${targetLang}/` : `/${targetLang}${unprefixed}`;
}
