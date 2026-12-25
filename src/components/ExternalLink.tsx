import type {AnchorHTMLAttributes} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {RosterOnEveryPage} from '@site/src/data/ecosystemRoster';
import {isOwnedDestination} from '@site/src/data/linkPolicy';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'rel' | 'target'> & {href: string};

/** An off-site link with the rel policy shared by docs prose and product links. */
export default function ExternalLink({href, ...props}: Props) {
  const {releasedElsewhere} = usePluginData('ecosystem-copy') as RosterOnEveryPage;
  return <a {...props} href={href} target="_blank" rel={isOwnedDestination(href, releasedElsewhere) ? 'noopener' : 'nofollow noopener noreferrer'} />;
}
