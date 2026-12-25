import type {ReactNode} from 'react';
import type {Props} from '@theme/Footer/Copyright';
import OriginalCopyright from '@theme-original/Footer/Copyright';
import LanguageSwitch from '@site/src/components/LanguageSwitch';
import styles from './styles.module.css';

/** The footer's last line: the language in use, as a button, then who made the site. */
export default function FooterCopyright(props: Props): ReactNode {
  return (
    <div className={styles.lastLine}>
      <LanguageSwitch place="footer" />
      <OriginalCopyright {...props} />
    </div>
  );
}
