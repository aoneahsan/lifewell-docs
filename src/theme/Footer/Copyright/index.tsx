import type {ReactNode} from 'react';
import type {Props} from '@theme/Footer/Copyright';
import OriginalCopyright from '@theme-original/Footer/Copyright';
import LanguageSwitch from '@site/src/components/LanguageSwitch';
import styles from './styles.module.css';

/**
 * The footer's last line: the language in use, as a button, then who made the site. Every language's words carry `{year}`,
 * so the year is the one the site was built in. Written out, nine languages still said 2026 on New Year's Day.
 */
export default function FooterCopyright({copyright}: Props): ReactNode {
  return (
    <div className={styles.lastLine}>
      <LanguageSwitch place="footer" />
      <OriginalCopyright copyright={copyright.replace('{year}', String(new Date().getFullYear()))} />
    </div>
  );
}
