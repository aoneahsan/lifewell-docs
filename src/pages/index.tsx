import type {ReactNode} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';

import {OTHER_PLATFORMS, PRIMARY_PLATFORM} from '@site/src/data/platforms';
import {HOME_DEFINITION} from '@site/src/data/home-guide';
import HomeGuide, {later} from '@site/src/components/HomeGuide';
import styles from './index.module.css';

/** The day these words last changed. Bump it with any edit below. */
const LAST_UPDATED = '2026-12-26';
const PORTFOLIO_PROJECT_URL = 'https://aoneahsan.com/projects/com.aoneahsan.lifewell';

/* Every `message` here is an approved word, with its twin in `i18n/en/code.json`: change both together. */
const START = [
  {to: '/intro', label: translate({id: 'home.start.intro.label', message: 'What LifeWell is'}), line: translate({id: 'home.start.intro.line', message: 'the seven areas around you, on one page.'})},
  {to: '/getting-started/install-web', label: translate({id: 'home.start.web.label', message: 'Use it on the web'}), line: translate({id: 'home.start.web.line', message: 'any current browser, a Google sign-in, nothing to install.'})},
  {to: '/getting-started/install-android', label: translate({id: 'home.start.android.label', message: 'Install on Android'}), line: translate({id: 'home.start.android.line', message: 'the same record, from Google Play.'})},
  {to: '/getting-started/first-run', label: translate({id: 'home.start.firstRun.label', message: 'The first run'}), line: translate({id: 'home.start.firstRun.line', message: 'six short steps, none of them required.'})},
];

const POPULAR = [
  {to: '/domains/people', label: translate({id: 'home.popular.people.label', message: 'People'}), line: translate({id: 'home.popular.people.line', message: 'you, the people who matter, and the family and work trees.'})},
  {to: '/domains/memories', label: translate({id: 'home.popular.memories.label', message: 'Memories'}), line: translate({id: 'home.popular.memories.line', message: 'photos, captions and scrapbook pages, with the files in your own Google Drive.'})},
  {to: '/domains/everyday', label: translate({id: 'home.popular.everyday.label', message: 'Everyday'}), line: translate({id: 'home.popular.everyday.line', message: 'calendar, appointments, notes, reminders and the shopping list.'})},
  {to: '/domains/sharing', label: translate({id: 'home.popular.sharing.label', message: 'Sharing'}), line: translate({id: 'home.popular.sharing.line', message: 'what a link carries, who sees it and how to end it.'})},
  {to: '/your-data/export', label: translate({id: 'home.popular.export.label', message: 'Export a copy'}), line: translate({id: 'home.popular.export.line', message: 'JSON, CSV or a PDF summary, capped at 5,000 rows a table.'})},
  {to: '/your-data/delete', label: translate({id: 'home.popular.delete.label', message: 'Delete your record'}), line: translate({id: 'home.popular.delete.line', message: 'the whole account, or one area while the rest stays.'})},
  {to: '/your-data/where-it-lives', label: translate({id: 'home.popular.where.label', message: 'Where your record lives'}), line: translate({id: 'home.popular.where.line', message: 'the database, your Google Drive, our own storage and the device, named plainly.'})},
  {to: '/concepts/privacy-and-security', label: translate({id: 'home.popular.privacy.label', message: 'Privacy and security'}), line: translate({id: 'home.popular.privacy.line', message: 'what leaves your device, and the claims LifeWell does not make.'})},
  {to: '/concepts/offline-and-sync', label: translate({id: 'home.popular.offline.label', message: 'Offline and sync'}), line: translate({id: 'home.popular.offline.line', message: 'what keeps working without a connection, and what waits for one.'})},
  {to: '/plans', label: translate({id: 'home.popular.plans.label', message: 'Plans'}), line: translate({id: 'home.popular.plans.line', message: 'Free, Pro and Family, priced in US dollars.'})},
  {to: '/developers/calendar-feeds', label: translate({id: 'home.popular.feeds.label', message: 'Calendar feeds'}), line: translate({id: 'home.popular.feeds.line', message: 'a read-only feed for Google Calendar, Apple Calendar or Outlook.'})},
  {to: '/compare', label: translate({id: 'home.popular.compare.label', message: 'Moving from another app'}), line: translate({id: 'home.popular.compare.line', message: 'dated guides for the family tree, organiser and health record products people leave.'})},
];

const FAQ = [
  {q: translate({id: 'home.faq.account.q', message: 'Do I need an account to read these guides?'}), a: translate({id: 'home.faq.account.a', message: 'No. Every page here is public. You need an account only to use LifeWell itself, and that is a Google sign-in on the web or in the Android app.'})},
  {q: translate({id: 'home.faq.health.q', message: 'Is LifeWell a health tracker?'}), a: translate({id: 'home.faq.health.a', message: 'No. It starts with you and the people in your life. Health is one of seven areas, there if you want it, and LifeWell does not diagnose anything or give medical advice.'})},
  {q: translate({id: 'home.faq.cost.q', message: 'How much does LifeWell cost?'}), a: translate({id: 'home.faq.cost.a', message: 'Free is permanent. Pro and Family are paid plans priced in US dollars, monthly or yearly, and the plans guide lists what each one includes.'})},
  {q: translate({id: 'home.faq.export.q', message: 'Can I get my record out?'}), a: translate({id: 'home.faq.export.a', message: 'Yes. Export a chosen date range as JSON or CSV, or make a PDF summary. Each table is capped at 5,000 rows per export, so a long history may need more than one export.'})},
  {q: translate({id: 'home.faq.iphone.q', message: 'Is there an iPhone app?'}), a: translate({id: 'home.faq.iphone.a', message: 'No. LifeWell runs in a current web browser and as an Android app on Google Play.'})},
  {q: translate({id: 'home.faq.mistake.q', message: 'Where do I report a mistake in a guide?'}), a: translate({id: 'home.faq.mistake.a', message: 'Write through the contact page on the LifeWell site. Each guide also links to its own source on GitHub, where the text can be edited.'})},
];

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {translate({id: 'site.name', message: 'LifeWell Documentation'})}
        </Heading>
        <p className="hero__subtitle">{translate({id: 'home.tagline', message: 'Keep the people and moments of your life in one place — and everything around them.'})}</p>
        {/* The definition, word for word as the app and the facts file say it, right under the title. */}
        <p className={styles.definition}>{translate({id: HOME_DEFINITION.id, message: HOME_DEFINITION.message})}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/intro">
            {translate({id: 'home.get_started', message: 'Get started →'})}
          </Link>
          <Link className="button button--secondary button--lg" href={PRIMARY_PLATFORM.href}>
            {translate({id: 'home.open_lifewell', message: 'Open LifeWell'})}
          </Link>
        </div>
        <p className={styles.also}>
          <span>{translate({id: 'home.also_on', message: 'Also on'})}</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">{translate({id: 'home.all_apps', message: 'All apps →'})}</Link>
        </p>
        <p className={styles.builtBy}>
          <Translate id="home.built_by_sentence" values={{team: <Link to="/about/the-developer">{translate({id: 'home.team', message: 'the LifeWell team'})}</Link>}}>
            {'Built and maintained by {team}.'}
          </Translate>{' '}
          {translate({id: 'home.licence', message: 'Documentation licensed CC BY 4.0.'})}
        </p>
      </div>
    </header>
  );
}

/** One guide per line: a link, then what the reader finds there. */
function GuideList({items, ordered}: {items: typeof START; ordered?: boolean}): ReactNode {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={styles.guides}>
      {items.map((item) => (
        <li key={item.to}><Link to={item.to}>{item.label}</Link> — {item.line}</li>
      ))}
    </List>
  );
}

/**
 * The docs home: what the guides are for, where to start, the guides people
 * open most, the questions asked about the docs themselves, and the date the page last changed. Its FAQPage
 * JSON-LD repeats the visible questions word for word; `plugins/seo-contract.ts` fails a build where they drift.
 */
export default function Home(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const updated = new Intl.DateTimeFormat(i18n.currentLocale === 'en' ? 'en-GB' : i18n.currentLocale, {dateStyle: 'long', timeZone: 'UTC'})
    .format(new Date(`${LAST_UPDATED}T00:00:00Z`));
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({'@type': 'Question', name: item.q, acceptedAnswer: {'@type': 'Answer', text: item.a}})),
  };
  return (
    <Layout
      title={translate({id: 'home.title', message: 'The people and moments of your life'})}
      description={translate({id: 'home.description', message: 'Public documentation for LifeWell, which keeps the people and moments of your life in one place: family, friends, memories and plans, on the web and Android.'})}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Head>
      <HomepageHeader />
      <main className={clsx('container', styles.home)}>
        <section aria-labelledby="home-intro">
          <Heading as="h2" id="home-intro">{translate({id: 'home.intro.title', message: 'What these guides are for'})}</Heading>
          <p>{translate({id: 'home.intro.p1', message: 'These are the public guides to LifeWell, an app on the web and Android for keeping the people and moments of your life in one place. LifeWell starts with you and the people who matter, gives each of them a page, and keeps photos, notes and appointments with the people and days they belong to. Wellbeing, mind and life stages sit around that for anyone who wants them.'})}</p>
          <p>{translate({id: 'home.intro.p2', message: 'The guides are written for three kinds of reader. If you are new, they take you from signing in to your first person and your first memory. If you already keep a record, they explain each of the seven areas, what a shared link actually shows, and how export and deletion work, limits included. If you build software, the developer pages cover calendar feeds, the API, webhooks and the MCP server.'})}</p>
          <p>{translate({id: 'home.intro.p3', message: 'Nothing here needs an account. Each guide says what LifeWell does and also what it does not do, and each one shows the date it last changed. When a guide and the app disagree, the app is right and the guide is wrong.'})}</p>
          <p className={styles.links}>
            <span><Link href={PRIMARY_PLATFORM.href}>{translate({id: 'home.links.app', message: 'Go to the LifeWell app'})}</Link>{' ·'}</span>
            <span><Link href={`${PRIMARY_PLATFORM.href}/plans`}>{translate({id: 'home.links.plans', message: 'LifeWell plans and prices'})}</Link>{' ·'}</span>
            <Link href={PORTFOLIO_PROJECT_URL}>{translate({id: 'home.links.project', message: 'The LifeWell project page'})}</Link>
          </p>
        </section>

        <section aria-labelledby="home-start">
          <Heading as="h2" id="home-start">{translate({id: 'home.start.title', message: 'Start here'})}</Heading>
          <GuideList items={START} ordered />
        </section>

        <section aria-labelledby="home-popular" {...later(POPULAR.length / 2)}>
          <Heading as="h2" id="home-popular">{translate({id: 'home.popular.title', message: 'Popular guides'})}</Heading>
          <GuideList items={POPULAR} />
        </section>

        <section aria-labelledby="home-faq" {...later(FAQ.length)}>
          <Heading as="h2" id="home-faq">{translate({id: 'home.faq.title', message: 'Questions about these docs'})}</Heading>
          <dl className={styles.faq}>
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <HomeGuide />

        <p className={styles.updated}>
          {translate({id: 'home.updated', message: 'Last updated'})} <time dateTime={LAST_UPDATED}>{updated}</time>
          {translate({id: 'home.updated.end', message: '.'})}
        </p>
      </main>
    </Layout>
  );
}
