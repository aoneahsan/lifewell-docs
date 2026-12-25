import {products, type EcosystemProduct} from '@site/src/data/ecosystemRoster';

export type ProductId = EcosystemProduct['id'];
export type ProductCopy = {
  card: string;
  title: string;
  intro: string;
  sections: {heading: string; body: string}[];
  facts: string[];
};

type ContentModule = {default?: ProductCopy} | ProductCopy;
type ContentContext = ((path: string) => ContentModule) & {keys(): string[]};

declare global {
  interface ImportMeta {
    webpackContext(directory: string, options: {recursive: boolean; regExp: RegExp; mode: 'sync'}): ContentContext;
  }
}

// This language's folder and no other (plugins/ecosystem-copy.ts). The locale gate rejects missing files before the
// multilingual build, so a published page never falls back to English.
const content = import.meta.webpackContext('@ecosystem-copy', {
  recursive: false,
  regExp: /\.json$/,
  mode: 'sync',
});

/** A product's whole text, in the language of the page. */
export function getCopy(id: ProductId): ProductCopy {
  const key = `./${id}.json`;
  if (!content.keys().includes(key)) throw new Error(`Missing ecosystem translation: ${key}`);
  const value = content(key);
  return 'default' in value && value.default ? value.default : value as ProductCopy;
}

export const getProduct = (id: ProductId) => products.find((product) => product.id === id);
