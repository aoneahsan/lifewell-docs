import {themes, type PrismTheme} from 'prism-react-renderer';

/** The colours of a code theme that are too pale to read on its own background, and the readable step of each (4.5 : 1 or more). */
const READABLE: Readonly<Record<string, string>> = {
  // GitHub's light theme, on #f9eff3.
  '#999988': '#62634f',
  '#e3116c': '#c00c5a',
  '#36acaa': '#0b6a68',
  '#00a4db': '#00658a',
  '#d73a49': '#b62334',
  // Dracula, on #190c12.
  'rgb(98, 114, 164)': 'rgb(152, 165, 208)',
};

/** The theme with its pale colours darkened or lifted, on the app's own ground for code. */
const readable = (theme: PrismTheme, backgroundColor: string): PrismTheme => ({
  ...theme,
  plain: {...theme.plain, backgroundColor},
  styles: theme.styles.map((entry) => ({
    ...entry,
    style: {...entry.style, ...(entry.style.color ? {color: READABLE[entry.style.color] ?? entry.style.color} : {})},
  })),
});

export const lightCodeTheme = readable(themes.github, '#f9eff3');
export const darkCodeTheme = readable(themes.dracula, '#190c12');
