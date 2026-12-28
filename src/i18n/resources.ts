import enCommon from '../locales/en/common.json';

export const defaultLanguage = 'en';
export const defaultNamespace = 'common';

/** To add a language, create its folder in src/locales and register it here. */
export const resources = {
  en: { common: enCommon },
} as const;
