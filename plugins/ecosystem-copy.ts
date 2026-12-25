/**
 * The other products' texts, in the language being built and in no other.
 *
 * - The band before the footer stands on every page. What it shows (a name, an address and one sentence for each of the
 *   main products) and the few addresses the link rule needs are the plugin's global data, so nothing else of the roster
 *   rides along in the main script.
 * - The pages under `/ecosystem` read a product's whole text through `@ecosystem-copy`, this language's folder.
 */
import {readFileSync} from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {mainProducts, releasedElsewhere, summaryOf, type RosterOnEveryPage} from '../src/data/ecosystemRoster';

export default function ecosystemCopy(context: LoadContext): Plugin {
  const folder = path.join(context.siteDir, 'src', 'content', 'ecosystem', context.i18n.currentLocale);
  return {
    name: 'ecosystem-copy',
    getPathsToWatch: () => [`${folder}/*.json`],
    contentLoaded({actions}) {
      const cards = mainProducts.map((product) => {
        const {card} = JSON.parse(readFileSync(path.join(folder, `${product.id}.json`), 'utf8')) as {card: string};
        return summaryOf(product, card);
      });
      actions.setGlobalData({cards, releasedElsewhere} satisfies RosterOnEveryPage);
    },
    configureWebpack: () => ({resolve: {alias: {'@ecosystem-copy': folder}}}),
  };
}
