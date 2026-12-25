/** The vendored "More from Zaions" roster, filtered and ordered here for the pages and the build plugins alike. */
import roster from './ecosystem.json';
import {isOwnedDestination} from './linkPolicy';

/** This site's own product. The vendored file leaves it out, and the filter below drops it again. */
export const CURRENT_PRODUCT_ID = 'lifewell';

/** What `/ecosystem` lists: the owner's main products in his order, then the rest by id. */
export const products = roster.products
  .filter((product) => product.showcase && product.id !== CURRENT_PRODUCT_ID)
  .sort((a, b) => (a.mainOrder ?? Infinity) - (b.mainOrder ?? Infinity) || (a.id < b.id ? -1 : 1));
export type EcosystemProduct = (typeof products)[number];

/** What the carousel before the footer shows: the rows the owner numbered (2026-12-19). */
export const mainProducts = products.filter((product) => product.mainOrder !== undefined);

/** Every released address the link rule would not know by its host: a store, a package registry, a product's own domain. */
export const releasedElsewhere: readonly string[] = [...new Set(
  roster.products.flatMap((product) => [product.liveUrl, product.docsUrl, ...Object.values(product.platforms)])
    .filter((url): url is string => typeof url === 'string' && !isOwnedDestination(url, []))
)];

/** The name after "Visit": the site's address when the row gives one, otherwise the product's name. */
export const visitNameOf = (product: EcosystemProduct): string => product.visitName ?? product.name;

/** The portfolio is the developer himself, so his page, label and structured data describe a person. */
export const isDeveloperPage = (id: string): boolean => id === 'aoneahsan-portfolio';

/** What a card shows of a product: enough for the band on every page, which carries nothing else of the roster. */
export interface ProductSummary {
  readonly id: string;
  readonly name: string;
  readonly visitName: string;
  readonly category: string;
  readonly liveUrl: string;
  /** One sentence, in the page's own language. */
  readonly card: string;
}

/** What every page carries of the roster (`plugins/ecosystem-copy.ts`). */
export interface RosterOnEveryPage {
  /** The band before the footer. */
  readonly cards: readonly ProductSummary[];
  readonly releasedElsewhere: readonly string[];
}

export const summaryOf = (product: EcosystemProduct, card: string): ProductSummary => ({
  id: product.id,
  name: product.name,
  visitName: visitNameOf(product),
  category: isDeveloperPage(product.id) ? 'developer' : product.category,
  liveUrl: product.liveUrl,
  card,
});
