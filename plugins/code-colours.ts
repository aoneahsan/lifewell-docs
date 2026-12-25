/**
 * The code highlighter comes with the pages that show code.
 *
 * The classic theme puts it into the main script of every page, the home page included, through a client module. That
 * module gives way to an empty one here, and `src/theme/CodeBlock` teaches the highlighter the site's languages instead.
 */
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

export default function codeColours(context: LoadContext): Plugin {
  return {
    name: 'code-colours',
    configureWebpack: (_config, _isServer, {currentBundler}) => ({
      plugins: [
        new currentBundler.instance.NormalModuleReplacementPlugin(
          /theme-classic[\\/]lib[\\/]prism-include-languages$/,
          path.join(context.siteDir, 'src', 'clientModules', 'nothing.ts')
        ),
      ],
    }),
  };
}
