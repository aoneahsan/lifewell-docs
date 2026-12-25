import {useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import {useHistorySelector} from '@docusaurus/theme-common';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

/** The list never grows past ten names and its own edges; with less room above the footer it scrolls inside. */
const MOST = 460;
const LEAST = 180;

const GLOBE = ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', 'M3.4 9h17.2M3.4 15h17.2', 'M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9c2.4-2.5 3.6-5.5 3.6-9S14.4 5.5 12 3Z'];
const TICK = ['m4.5 12.5 5 5 10-11'];
const CHEVRON = ['m6 15 6-6 6 6'];

function LineIcon({shapes, className}: {shapes: string[]; className?: string}): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes.map((shape) => <path key={shape} d={shape} />)}
    </svg>
  );
}

const namesIn = (box: HTMLElement): HTMLAnchorElement[] => [...box.querySelectorAll('a')];

function close(box: HTMLDetailsElement | null, backToButton: boolean): void {
  if (!box) return;
  box.open = false;
  if (backToButton) box.querySelector('summary')?.focus({preventScroll: true});
}

/** Gives the list the room there is above the footer's button, and starts it on the language in use. */
function settle(box: HTMLDetailsElement, place: 'header' | 'footer'): void {
  const list = box.querySelector('ul');
  const current = box.querySelector<HTMLAnchorElement>('a[aria-current]');
  if (!list || !current) return;
  if (place === 'footer') {
    const header = document.querySelector('.navbar')?.getBoundingClientRect().bottom ?? 0;
    const room = box.getBoundingClientRect().top - header - 16;
    list.style.maxHeight = `${Math.max(LEAST, Math.min(MOST, room))}px`;
  }
  list.scrollTop = current.offsetTop - (list.clientHeight - current.offsetHeight) / 2;
  current.focus({preventScroll: true});
}

/**
 * The language control: a globe in the header, and the language in use as a named button first on the footer's last
 * line. Both open the same ten names, each in its own script.
 *
 * It is a `<details>` with real links inside, so it opens and works before the page's script has arrived and without
 * any script at all. The script adds what a menu has: arrows, Home and End, Escape, a press outside.
 */
export default function LanguageSwitch({place}: {place: 'header' | 'footer'}): ReactNode {
  const {i18n: {currentLocale, locales, localeConfigs}} = useDocusaurusContext();
  const {createUrl} = useAlternatePageUtils();
  const search = useHistorySelector((history) => history.location.search);
  const hash = useHistorySelector((history) => history.location.hash);
  const box = useRef<HTMLDetailsElement>(null);
  const [isOpen, setOpen] = useState(false);

  // Somebody may have opened it before the script was here.
  useEffect(() => setOpen(box.current?.open ?? false), []);

  useEffect(() => {
    const here = box.current;
    if (!isOpen || !here) return;
    settle(here, place);
    const handlePress = (event: PointerEvent): void => {
      if (!here.contains(event.target as Node)) close(here, here.contains(document.activeElement));
    };
    document.addEventListener('pointerdown', handlePress);
    return () => document.removeEventListener('pointerdown', handlePress);
  }, [isOpen, place]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDetailsElement>): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const here = event.currentTarget;
    if (!here.open) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      here.open = true;
      return;
    }
    const names = namesIn(here);
    const at = names.indexOf(document.activeElement as HTMLAnchorElement);
    const next = {
      ArrowDown: (at + 1) % names.length,
      ArrowUp: (Math.max(at, 0) - 1 + names.length) % names.length,
      Home: 0,
      End: names.length - 1,
    }[event.key];
    if (next === undefined && event.key !== 'Escape') return;
    event.preventDefault();
    if (next === undefined) close(here, true);
    else names[next]?.focus();
  };

  /** The language in use is only a way to close the list; every other one is an ordinary link to the same page. */
  const handleChoice = (event: MouseEvent, isCurrent: boolean): void => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (isCurrent) event.preventDefault();
    close(box.current, isCurrent);
  };

  const label = translate({id: 'nav.language.button', message: 'Language', description: 'The name of the globe button in the header and of the language button in the footer'});
  const isNamed = place === 'footer';
  return (
    <details ref={box} className={isNamed ? styles.footer : styles.header}
      onToggle={(event) => setOpen(event.currentTarget.open)} onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(event.currentTarget, false);
      }}>
      <summary className={isNamed ? styles.named : styles.round}>
        <LineIcon shapes={GLOBE} className={isNamed ? styles.smallGlobe : styles.globe} />
        <span className={styles.unseen}>{label} </span>
        {isNamed && (
          <>
            <span lang={currentLocale} dir="auto">{localeConfigs[currentLocale]?.label}</span>
            <LineIcon shapes={CHEVRON} className={styles.chevron} />
          </>
        )}
      </summary>
      <ul className={`${styles.list} ${isNamed ? styles.above : styles.below}`}
        aria-label={translate({id: 'nav.language.menu', message: 'Choose a language', description: 'The name of the list of the ten languages'})}>
        {locales.map((locale) => {
          const isCurrent = locale === currentLocale;
          return (
            <li key={locale}>
              <a href={`${createUrl({locale, fullyQualified: false})}${search}${hash}`} hrefLang={localeConfigs[locale]?.htmlLang}
                className={styles.name} aria-current={isCurrent ? 'page' : undefined} onClick={(event) => handleChoice(event, isCurrent)}>
                <span lang={locale} dir="auto">{localeConfigs[locale]?.label}</span>
                {isCurrent && <LineIcon shapes={TICK} className={styles.tick} />}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
