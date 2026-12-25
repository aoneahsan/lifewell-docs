import type {CSSProperties, ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {translate} from '@docusaurus/Translate';

import {HOME_GUIDE, HOME_KEEPING, guideId, type GuideLink, type GuideSection, type GuideTerm} from '@site/src/data/home-guide';
import styles from '../pages/index.module.css';

/* The ids are built from `home-guide.ts`; every one of them is in each locale's `code.json` (checked by `yarn i18n:check`). */
const say = (id: string, message: string): string => translate({id, message});

function isTerm(item: GuideLink | GuideTerm): item is GuideTerm {
  return 'term' in item;
}

/** For a section below the first screens: it is laid out later, and keeps a place as large as its number of entries. */
export function later(entries: number): {'data-later': string; style: CSSProperties} {
  return {'data-later': '', style: {'--entries': entries} as CSSProperties};
}

/** One section's body, laid out as its data says. */
function Items({section}: {section: GuideSection}): ReactNode {
  if (section.layout === 'terms') {
    return (
      <dl className={styles.faq}>
        {section.items.filter(isTerm).map((item) => (
          <div key={item.id}>
            <dt>{say(guideId(section.id, item.id, 'term'), item.term)}</dt>
            <dd>{say(guideId(section.id, item.id, 'body'), item.body)}</dd>
          </div>
        ))}
      </dl>
    );
  }
  const List = section.layout === 'steps' ? 'ol' : 'ul';
  return (
    <List className={styles.guides}>
      {section.items.filter((item): item is GuideLink => !isTerm(item)).map((item) => (
        <li key={item.id}>
          <Link to={item.to}>{say(guideId(section.id, item.id, 'label'), item.label)}</Link>
          {' — '}
          {say(guideId(section.id, item.id, 'body'), item.body)}
        </li>
      ))}
    </List>
  );
}

/** AMENDMENT 344: the thirteen sections after "Questions about these docs", and how the guides are kept. */
export default function HomeGuide(): ReactNode {
  return (
    <>
      {HOME_GUIDE.map((section) => (
        <section key={section.id} aria-labelledby={`home-${section.id}`} {...later(section.items.length)}>
          <Heading as="h2" id={`home-${section.id}`}>{say(guideId(section.id, null, 'title'), section.title)}</Heading>
          <p>{say(guideId(section.id, null, 'lede'), section.lede)}</p>
          <Items section={section} />
        </section>
      ))}
      <section aria-labelledby="home-keeping" {...later(0)}>
        <Heading as="h2" id="home-keeping">{say(HOME_KEEPING.title.id, HOME_KEEPING.title.message)}</Heading>
        <p>{say(HOME_KEEPING.body.id, HOME_KEEPING.body.message)}</p>
      </section>
    </>
  );
}
