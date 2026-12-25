import type {ReactNode} from 'react';
import type {Props} from '@theme/NavbarItem/LocaleDropdownNavbarItem';
import LanguageSwitch from '@site/src/components/LanguageSwitch';

/** The header's globe. It stays in the bar at every width, so the menu that slides in on a phone does not list the languages again. */
export default function LocaleDropdownNavbarItem({mobile}: Props): ReactNode {
  return mobile ? null : <LanguageSwitch place="header" />;
}
