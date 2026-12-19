/** The vendored "More from Zaions" roster, filtered and ordered here for the pages and the build plugins alike. */
import roster from './ecosystem.json';

/** This site's own product. The vendored file leaves it out, and the filter below drops it again. */
export const CURRENT_PRODUCT_ID = 'lifewell';

/** What `/ecosystem` lists: the owner's main products in his order, then the rest by id. */
export const products = roster.products
  .filter((product) => product.showcase && product.id !== CURRENT_PRODUCT_ID)
  .sort((a, b) => (a.mainOrder ?? Infinity) - (b.mainOrder ?? Infinity) || (a.id < b.id ? -1 : 1));
export type EcosystemProduct = (typeof products)[number];

/** What the carousel before the footer shows: the rows the owner numbered (2026-12-19). */
export const mainProducts = products.filter((product) => product.mainOrder !== undefined);

/** The name after "Visit": the site's address when the row gives one, otherwise the product's name. */
export const visitNameOf = (product: EcosystemProduct): string => product.visitName ?? product.name;

/** The portfolio is the developer himself, so his page, label and structured data describe a person. */
export const isDeveloperPage = (id: string): boolean => id === 'aoneahsan-portfolio';
