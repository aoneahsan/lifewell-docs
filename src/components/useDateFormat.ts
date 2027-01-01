import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * How this site writes a date: the blog's own way (the day, the month in words, the year, in UTC), in the page's language.
 *
 * @returns the formatter
 */
export function useDateFormat(): Intl.DateTimeFormat {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.localeConfigs[i18n.currentLocale];
  return new Intl.DateTimeFormat(locale?.htmlLang ?? i18n.currentLocale, {
    calendar: locale?.calendar,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
