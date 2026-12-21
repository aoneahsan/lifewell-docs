import Link from '@docusaurus/Link';
import ExternalLink from '@site/src/components/ExternalLink';
import {visitNameOf, type EcosystemProduct} from '@site/src/data/ecosystemRoster';
import type {ProductId} from './data';
import {getCopy, useEcosystemLocale} from './data';
import {ecosystemCategory, ecosystemWords} from './words';

/**
 * `level` is the card name's heading level: 2 on /ecosystem, where the cards sit straight under the page's h1, and 3
 * in the showcase, where they sit under its h2. A skipped level breaks the outline screen readers and engines read.
 */
type Props = {product: EcosystemProduct; compact?: boolean; level?: 2 | 3};

/** A product card uses the LifeWell angle and the product's own mark. */
export default function ProductCard({product, compact = false, level = 3}: Props) {
  const Name = level === 2 ? 'h2' : 'h3';
  const locale = useEcosystemLocale();
  const copy = getCopy(product.id as ProductId, locale);
  const words = ecosystemWords();
  return (
    <article className={`eco-card${compact ? ' eco-card--compact' : ''}`}>
      <div className="eco-card__head">
        <img src={`/ecosystem/${product.id}.svg`} width="56" height="56" alt="" loading="lazy" />
        <div>
          <span className="eco-kicker">{ecosystemCategory(product)}</span>
          <Name className="eco-card__name">{product.name}</Name>
        </div>
      </div>
      <p>{copy.card}</p>
      <div className="eco-actions">
        <ExternalLink href={product.liveUrl} className="eco-action eco-action--primary">
          {words.visit(visitNameOf(product))}
        </ExternalLink>
        <Link to={`/ecosystem/${product.id}`} className="eco-action eco-action--quiet">{words.details}</Link>
      </div>
    </article>
  );
}
