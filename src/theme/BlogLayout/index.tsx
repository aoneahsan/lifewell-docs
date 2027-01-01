/**
 * Ejected from `@docusaurus/theme-classic` for one reason: the theme puts a post's column of contents beside `<main>`
 * in a plain `<div>`, so it stood in no landmark and somebody who moves by landmarks never met it. Here it is a
 * `<nav>` with the name the same list has on a phone. Nothing else differs from the theme's own file.
 *
 * Forked theme code: compare it with `node_modules/@docusaurus/theme-classic/src/theme/BlogLayout/index.tsx` whenever
 * Docusaurus is upgraded.
 */
import type {ReactNode} from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';
import {translate} from '@docusaurus/Translate';
import type {Props} from '@theme/BlogLayout';

export default function BlogLayout(props: Props): ReactNode {
  const {sidebar, toc, children, ...layoutProps} = props;
  const hasSidebar = sidebar && sidebar.items.length > 0;

  return (
    <Layout {...layoutProps}>
      <div className="container margin-vert--lg">
        <div className="row">
          <BlogSidebar sidebar={sidebar} />
          <main
            className={clsx('col', {
              'col--7': hasSidebar,
              'col--9 col--offset-1': !hasSidebar,
            })}>
            {children}
          </main>
          {toc && (
            <nav
              className="col col--2"
              aria-label={translate({
                id: 'theme.TOCCollapsible.toggleButtonLabel',
                message: 'On this page',
                description: 'The label used by the button on the collapsible TOC component',
              })}>
              {toc}
            </nav>
          )}
        </div>
      </div>
    </Layout>
  );
}
