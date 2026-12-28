import { useTranslation } from 'react-i18next';

/** Joins items the way the current language does. */
export function useListFormat() {
  const { i18n } = useTranslation();
  const formatWith = (options: Intl.ListFormatOptions) => (items: readonly string[]) =>
    new Intl.ListFormat(i18n.language, options).format(items);

  return {
    /** "Acorn, Apple, Wildberry" */
    list: formatWith({ type: 'unit' }),
    /** "Acorn, Apple, and Wildberry" */
    listWithAnd: formatWith({ type: 'conjunction' }),
    /** "Acorn, Apple, or Wildberry" */
    listWithOr: formatWith({ type: 'disjunction' }),
  };
}
