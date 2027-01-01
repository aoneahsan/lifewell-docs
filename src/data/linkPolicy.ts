import ownerProfile from './owner-profile.json';

/** His own domain, the organisation's, and the product domains outside both, `*.` stripped: `docs.` and `www.` follow their apex. */
const ownHosts = [
  ...[ownerProfile.person.url, ownerProfile.organization.url].map((url) => new URL(url).hostname),
  ...ownerProfile.ownedHosts.filter((host) => /^[a-z*.-]+$/.test(host)).map((host) => host.replace(/^\*\./, '')),
];

/** The owner's domains and profiles, and the one API address the developer guides name. */
function isOnOwnHost(url: URL): boolean {
  const host = url.hostname.toLowerCase();
  if (ownHosts.some((own) => host === own || host.endsWith(`.${own}`))) return true;
  if (host === 'github.com' && (url.pathname === '/aoneahsan' || url.pathname.startsWith('/aoneahsan/'))) return true;
  if (host === 'www.linkedin.com' && url.pathname.startsWith('/in/aoneahsan')) return true;
  if (host === 'play.google.com' && url.pathname === '/store/apps/details' && url.searchParams.get('id')?.startsWith('com.aoneahsan.') === true) return true;
  // The developer guides name this exact hosted LifeWell API and MCP endpoint.
  return host === 'mednqghfhaazsikbmtiz.supabase.co' &&
    (url.pathname.startsWith('/functions/v1/api/v1/') || url.pathname === '/functions/v1/mcp');
}

/**
 * True for the owner's addresses, and for the products released on somebody else's host.
 *
 * @param href - an absolute address
 * @param releasedElsewhere - those products' addresses (`ecosystemRoster.ts`; a page reads them from the plugin's data)
 */
export function isOwnedDestination(href: string, releasedElsewhere: readonly string[]): boolean {
  const url = new URL(href);
  return isOnOwnHost(url) || releasedElsewhere.some((value) => {
    const owned = new URL(value);
    /* On Google Play every app has the same path: only its `id` says whose page it is. */
    const app = owned.searchParams.get('id');
    return owned.origin === url.origin && (app === null || app === url.searchParams.get('id')) &&
      (owned.pathname === '/' || url.pathname === owned.pathname || url.pathname.startsWith(`${owned.pathname.replace(/\/$/, '')}/`));
  });
}
