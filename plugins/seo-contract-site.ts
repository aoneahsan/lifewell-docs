/**
 * The site-wide half of the build-output SEO contract (`seo-contract.ts` runs it): the publisher graph, the
 * "More from Zaions" band and the LifeWell project-page link on every page, the home's words, FAQ and links in the
 * VISIBLE part of the HTML, the link law, sitemap ⇄ canonical equality, and no local path in the client bundle.
 *
 * Owner decisions behind it: 2026-11-27 (publisher graph on every page, never noindex a public page), 2026-11-25
 * (our links followed, third-party links nofollow), 2026-12-18 (nothing in noscript, template, hidden, inert,
 * aria-hidden or display:none counts as content), and the 2026-12-19 cross-link box (aoneahsan.com project page).
 */
import {existsSync, readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';

export const PORTFOLIO_PROJECT_URL = 'https://aoneahsan.com/projects/com.aoneahsan.lifewell';
const PERSON_ID = 'https://aoneahsan.com/#person';
const ZAIONS_ID = 'https://zaions.com/#organization';
const APP_ID = 'https://lifewell.aoneahsan.com/#application';
const APP_ORIGIN = 'https://lifewell.aoneahsan.com';
const HOME_MIN_WORDS = 500;

type Node = Record<string, unknown>;

const decode = (text: string): string =>
  text.replace(/&nbsp;/g, ' ').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code))).replace(/&amp;/g, '&');
const squash = (text: string): string => decode(text).replace(/\s+/g, ' ').trim();
const textOf = (html: string): string => squash(html.replace(/<[^>]+>/g, ' '));
/* Docusaurus' minifier drops the quotes around a value that needs none, so every attribute test allows both forms. */
const attr = (tag: string, name: string): string | undefined => {
  const match = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i').exec(tag);
  return match?.[1] ?? match?.[2] ?? match?.[3];
};
const links = (html: string): string[] => [...html.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => attr(tag, 'href') ?? '');

/** Remove every element whose opening tag matches `opener`, children included, by counting same-name tags. */
function dropElements(html: string, opener: RegExp): string {
  let out = html;
  for (;;) {
    const match = opener.exec(out);
    const name = match ? /^<([a-zA-Z][\w-]*)/.exec(match[0])?.[1] : undefined;
    if (!match || !name) return out;
    const tag = new RegExp(`<(/?)${name}\\b[^>]*>`, 'gi');
    tag.lastIndex = match.index + match[0].length;
    let depth = 1;
    let end = out.length;
    for (let next = tag.exec(out); next; next = tag.exec(out)) {
      depth += next[1] === '/' ? -1 : 1;
      if (depth === 0) {
        end = next.index + next[0].length;
        break;
      }
    }
    out = out.slice(0, match.index) + out.slice(end);
  }
}

/** The body a person and a non-JavaScript crawler both see: hidden wrappers of every kind removed. */
export function visiblePart(html: string): string {
  const body = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? '';
  let out = body.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, '');
  out = dropElements(out, /<[a-zA-Z][\w-]*\b[^>]*\s(?:hidden|inert)(?:[\s=>/][^>]*)?>/i);
  out = dropElements(out, /<[a-zA-Z][\w-]*\b[^>]*\saria-hidden=["']?true["']?(?=[\s>])[^>]*>/i);
  out = dropElements(out, /<[a-zA-Z][\w-]*\b[^>]*\sstyle=(?:"[^"]*display:\s*none[^"]*"|display:none)(?=[\s>])[^>]*>/i);
  return out;
}

function nodesOf(html: string): Node[] | 'unparsable' {
  const nodes: Node[] = [];
  for (const [, json = ''] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(json) as Node | Node[];
      for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
        nodes.push(node, ...(Array.isArray(node['@graph']) ? (node['@graph'] as Node[]) : []));
      }
    } catch {
      return 'unparsable';
    }
  }
  return nodes;
}

/**
 * Site-wide checks for one locale's served page.
 *
 * @param params.html - the page
 * @param params.route - its route inside the locale (`/`, `/intro/`)
 * @param params.isOwn - whether an absolute URL is ours (followed) or a third party's (nofollow)
 * @returns the problems found
 */
export function siteProblems({html, route, isOwn}: {html: string; route: string; isOwn: (url: string) => boolean}): string[] {
  const problems: string[] = [];
  const nodes = nodesOf(html);
  if (nodes === 'unparsable') return ['a JSON-LD block does not parse'];
  if (!nodes.some((node) => node['@type'] === 'Person' && node['@id'] === PERSON_ID)) problems.push('no owner Person in JSON-LD');
  if (!nodes.some((node) => node['@type'] === 'Organization' && node['@id'] === ZAIONS_ID)) problems.push('no Zaions Organization in JSON-LD');
  const app = nodes.find((node) => node['@type'] === 'SoftwareApplication' && node['@id'] === APP_ID);
  const offers = app?.offers as Node | undefined;
  const priced = Array.isArray(offers?.offers) ? (offers.offers as Node[]) : offers ? [offers] : [];
  if (!app) problems.push('no LifeWell SoftwareApplication in JSON-LD');
  else if (priced.length === 0 || !priced.every((offer) => offer.price !== undefined && typeof offer.priceCurrency === 'string')) problems.push('SoftwareApplication has no priced offers');

  const visible = visiblePart(html);
  if (route !== '/ecosystem/' && !/class=["']?ecosystem-showcase["']?(?=[\s>])/.test(visible)) problems.push('no visible "More from Zaions" band');
  const visibleLinks = links(visible);
  if (!visibleLinks.includes(PORTFOLIO_PROJECT_URL)) problems.push('no visible link to the LifeWell project page');

  /* Docusaurus' base-url failure banner lives as a string inside a script, not as a link on the page. */
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  for (const [tag] of markup.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(tag, 'href') ?? '';
    if (!/^https?:\/\//.test(href)) continue;
    const rel = (attr(tag, 'rel') ?? '').toLowerCase();
    if (isOwn(href) && /nofollow|ugc|sponsored/.test(rel)) problems.push(`our link ${href} is not followed`);
    if (!isOwn(href) && !/nofollow/.test(rel)) problems.push(`third-party link ${href} is not nofollow`);
  }

  if (route === '/') {
    const words = textOf(visible).split(' ').filter(Boolean).length;
    if (words < HOME_MIN_WORDS && /<html[^>]+lang=["']?en/.test(html)) problems.push(`home has ${words} visible words (want ≥ ${HOME_MIN_WORDS})`);
    if (!/<time\s+datetime=["']?\d{4}-\d{2}-\d{2}["'\s>]/i.test(visible)) problems.push('home has no visible <time datetime> last-updated line');
    if (!visibleLinks.some((href) => href === APP_ORIGIN || href === `${APP_ORIGIN}/`)) problems.push('home has no visible link to the app');
    if (!visibleLinks.includes(`${APP_ORIGIN}/plans`)) problems.push('home has no visible link to the plans');
    const faq = nodes.find((node) => node['@type'] === 'FAQPage');
    const questions = (faq?.mainEntity as Node[] | undefined) ?? [];
    if (questions.length < 4 || questions.length > 6) problems.push(`home FAQPage has ${questions.length} questions (want 4–6)`);
    const seen = textOf(visible);
    for (const question of questions) {
      const name = squash(String(question.name ?? ''));
      const answer = squash(String((question.acceptedAnswer as Node | undefined)?.text ?? ''));
      if (!seen.includes(name)) problems.push(`home FAQPage question not visible: "${name.slice(0, 50)}"`);
      if (!seen.includes(answer)) problems.push(`home FAQPage answer not visible: "${answer.slice(0, 50)}"`);
    }
  }
  return problems;
}

/** The canonical every indexable page declares, for the sitemap ⇄ canonical comparison. */
export const canonicalOf = (html: string): string | undefined =>
  /<link[^>]+rel=["']?canonical["']?[^>]*href=["']?([^"'\s>]+)/.exec(html)?.[1];

/**
 * Nothing local or private in what the browser downloads: no machine path in any served text file, no private
 * tree name in the client JavaScript.
 *
 * @param buildDir - the whole build output
 * @returns the problems found
 */
export function bundleProblems(buildDir: string): string[] {
  const problems: string[] = [];
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
  if (!existsSync(buildDir)) return [`${buildDir} does not exist`];
  for (const file of walk(buildDir).filter((name) => /\.(js|html|css|json|txt|xml)$/.test(name))) {
    const text = readFileSync(file, 'utf8');
    const where = path.relative(buildDir, file);
    if (/(?<![\w.%-])\/home\/[a-z]|file:\/\/\//.test(text)) problems.push(`${where}: contains a local absolute path`);
    if (file.endsWith('.js') && /production-projects\/|all-projects-brand-kits/.test(text)) problems.push(`${where}: names a private source tree`);
  }
  return problems;
}
