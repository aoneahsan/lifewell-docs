import type {ComponentProps} from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import OriginalLayout from '@theme-original/Layout';
import ownerProfile from '@site/src/data/owner-profile.json';
import planOffers from '@site/src/data/plan-offers.json';

const SITE_URL = 'https://lifewell-docs.aoneahsan.com';

/** The site entity is emitted in each locale's prerendered HTML. */
export default function Layout(props: ComponentProps<typeof OriginalLayout>) {
  const {i18n} = useDocusaurusContext();
  const siteUrl = new URL(useBaseUrl('/'), SITE_URL).href;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: siteUrl,
        name: translate({id: 'site.name', message: 'LifeWell Documentation'}),
        description: translate({id: 'site.description', message: 'Public documentation for LifeWell, which keeps the people and moments of your life in one place: your family and friends, what you know about them, your memories and your plans, with wellbeing, mind and life stages around them. Written by the LifeWell team.'}),
        creator: {'@id': `${ownerProfile.person.url}/#person`},
        publisher: {'@id': `${ownerProfile.organization.url}/#organization`},
        inLanguage: i18n.currentLocale === 'en' ? 'en-GB' : i18n.currentLocale,
      },
      {
        '@type': 'Person', '@id': `${ownerProfile.person.url}/#person`,
        name: ownerProfile.person.name, alternateName: ownerProfile.person.alternateName,
        url: ownerProfile.person.url, sameAs: ownerProfile.person.sameAs,
        jobTitle: ownerProfile.person.jobTitle,
        worksFor: {'@id': `${ownerProfile.organization.url}/#organization`},
      },
      {
        '@type': 'Organization', '@id': `${ownerProfile.organization.url}/#organization`,
        name: ownerProfile.organization.name, alternateName: ownerProfile.organization.alternateName,
        url: ownerProfile.organization.url, logo: ownerProfile.organization.logo,
        founder: {'@id': `${ownerProfile.person.url}/#person`},
        sameAs: ownerProfile.organization.sameAs,
      },
      {
        /* The same node the app emits (`@id` and offers), so both hosts describe one product. Offers are vendored
           from the app's plan registry (`src/data/plan-offers.json`); never typed here. */
        '@type': 'SoftwareApplication', '@id': 'https://lifewell.aoneahsan.com/#application',
        name: 'LifeWell', url: 'https://lifewell.aoneahsan.com',
        applicationCategory: 'LifestyleApplication', operatingSystem: 'Web, Android',
        image: 'https://lifewell.aoneahsan.com/og-image.png',
        offers: planOffers.offers,
        description: translate({id: 'home.tagline', message: 'Keep the people and moments of your life in one place — and everything around them.'}),
        logo: {'@type': 'ImageObject', url: `${SITE_URL}/img/logo.svg`},
        creator: {'@id': `${ownerProfile.person.url}/#person`},
        publisher: {'@id': `${ownerProfile.organization.url}/#organization`},
      },
    ],
  };
  return <OriginalLayout {...props}><Head>
    <meta name="keywords" content={`${translate({id: 'site.keywords', message: 'LifeWell, family tree, people, memories, family and friends, notes, calendar, wellbeing, Android app'})}, ${ownerProfile.keywords}`} />
    {/* The site's brand name, one form in every locale (the navbar's own title): an answer engine matches the
        entity by name, and "LifeWell Documentation" in ten spellings is ten names (Gate AEO, AEO-08). */}
    <meta property="og:site_name" content="LifeWell Docs" />
    <script type="application/ld+json">{JSON.stringify(data)}</script>
  </Head>{props.children}</OriginalLayout>;
}
