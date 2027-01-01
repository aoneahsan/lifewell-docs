/**
 * The long half of the docs home: the definition under the title, then thirteen sections that send a reader to the
 * right guide. The English here is the `message` every `translate()` call falls back to; each locale's
 * `i18n/<locale>/code.json` carries the same ids, English included, so change a text in both.
 *
 * A link starting with `/` is a guide on this site; one starting with `https://` is the LifeWell app.
 */

export type GuideLink = {readonly id: string; readonly to: string; readonly label: string; readonly body: string};
export type GuideTerm = {readonly id: string; readonly term: string; readonly body: string};
export type GuideSection = {
  readonly id: string;
  readonly title: string;
  readonly lede: string;
  readonly layout: 'steps' | 'links' | 'terms';
  readonly items: readonly (GuideLink | GuideTerm)[];
};

const APP = 'https://lifewellapp.com';

/** The definition that opens the page, right under the title. */
export const HOME_DEFINITION = {
  id: 'home.definition',
  message:
    'LifeWell keeps the people and moments of your life in one place. These are its public guides, for the web app and the Android app, free to read without an account.',
} as const;

export const HOME_GUIDE: readonly GuideSection[] = [
  {
    id: 'first-hour',
    title: 'Your first hour, with the guide for each step',
    lede: 'The order most people take on their first day. Each step names the guide that explains it, so you can stop at any point and come back.',
    layout: 'steps',
    items: [
      {id: 'signIn', to: '/getting-started/install-web', label: 'Sign in with Google', body: 'Open the app in a current browser or install it from Google Play. Google is the only way in, so there is no password to choose and none for LifeWell to keep.'},
      {id: 'setup', to: '/getting-started/first-run', label: 'Answer the six setup steps', body: 'A welcome, a few words about you, your phone number, the areas you want, the reminders you might allow, and done. None of them is required, and every answer can be changed later.'},
      {id: 'person', to: '/domains/people', label: 'Add one person', body: 'A name and how they belong in your life is enough. Importing contacts brings names only, and adding someone never contacts them.'},
      {id: 'memory', to: '/domains/memories', label: 'Keep one memory', body: 'Write what happened, with the date and the place. Connect Google Drive before you attach a photo, because the file goes to your own Drive.'},
      {id: 'tour', to: '/getting-started/tours-and-walkthrough', label: 'Take the tour, if you like', body: 'Important pages carry a short tour you can start, skip or close. The walkthrough page shows the same ground with real screens.'},
      {id: 'copy', to: '/your-data/export', label: 'Take a first copy', body: 'Export a date range as JSON or CSV, or make a PDF summary, so you know from day one that your record leaves with you.'},
    ],
  },
  {
    id: 'sections',
    title: 'How the guides are arranged',
    lede: 'The sidebar follows the same groups. Each group opens with the guide most people need first.',
    layout: 'links',
    items: [
      {id: 'start', to: '/getting-started/install-web', label: 'Getting started', body: 'Signing in on the web and on Android, the first run, and the tours. Read these once and you will not need them again.'},
      {id: 'domains', to: '/domains/overview', label: 'The seven areas', body: 'One guide for each part of a life LifeWell holds, with what each screen does and what it leaves out.'},
      {id: 'features', to: '/features/calendar-and-appointments', label: 'Features', body: 'The tools that cross areas: the calendar and appointments, reminders, search, maps, the shopping list and referrals.'},
      {id: 'concepts', to: '/concepts/architecture', label: 'Concepts', body: 'How LifeWell is put together: the data model, privacy and security, offline behaviour, appearance, languages and units.'},
      {id: 'data', to: '/your-data/where-it-lives', label: 'Your data', body: 'Where each kind of record is stored, how to export it, and what deleting an area or the whole account removes.'},
      {id: 'plans', to: '/plans', label: 'Plans and platforms', body: 'Free, Pro and Family with every limit written out, and what runs on the web, on Android and where there is no app.'},
      {id: 'developers', to: '/developers', label: 'Developers', body: 'The API, access keys, webhooks, calendar feeds and the MCP server for Claude and ChatGPT, each with its limits.'},
      {id: 'compare', to: '/compare', label: 'Comparisons', body: 'Dated pages on how LifeWell sits beside the apps people already use, with sources and the cases where the other app suits you better.'},
    ],
  },
  {
    id: 'areas',
    title: 'The seven areas in brief',
    lede: 'Six of them have a switch in settings. Sharing has none, because what you have shown other people must stay in view for you.',
    layout: 'links',
    items: [
      {id: 'people', to: '/domains/people', label: 'People', body: 'You first, then the people who matter, each with a page for what they told you and what they like. The family tree and the work tree are drawn from the relationships you enter; neither searches for relatives.'},
      {id: 'memories', to: '/domains/memories', label: 'Memories', body: 'Dated entries with your words, the place, and the people you tag in a photo. Photos and videos live in your Google Drive under a scope that reaches only the files LifeWell created.'},
      {id: 'everyday', to: '/domains/everyday', label: 'Everyday', body: 'One calendar for the dates already in your record, appointments that keep your questions, notes in one level of folders, reminders and a shopping list.'},
      {id: 'sharing', to: '/domains/sharing', label: 'Sharing', body: 'A connection between two accounts carries nothing until you choose an item. A link can carry a tracker, your medications or a tree, and every link has its own Revoke.'},
      {id: 'health', to: '/domains/health', label: 'Health', body: 'Readings you enter, medicines with inbox prompts, water and food. A goal you set can sit beside a tracker; the app never decides whether a result is safe.'},
      {id: 'mind', to: '/domains/mind', label: 'Mind', body: 'Mood in five plain words, a journal, gratitude, breathing sessions and sleep. Days with nothing in them stay empty and cost you nothing.'},
      {id: 'stages', to: '/domains/stages', label: 'Life stages', body: 'Cycle dates with an estimate that can be wrong when cycles vary, and a baby\'s feeds, sleep, nappies and growth beside WHO reference curves.'},
    ],
  },
  {
    id: 'platforms',
    title: 'The web app and the Android app',
    lede: 'They are the same application with the same account and the same record. A few things differ because a phone can do what a browser tab cannot.',
    layout: 'links',
    items: [
      {id: 'web', to: '/platforms/web', label: 'On the web', body: 'Current versions of Chrome, Edge, Firefox and Safari. The app needs JavaScript; its public pages can be read without it.'},
      {id: 'android', to: '/platforms/android', label: 'On Android', body: 'Android 9 or later, from Google Play. A device below that cannot install the app, and Play hides the listing rather than explaining why.'},
      {id: 'reminders', to: '/platforms/web', label: 'Reminders with the app closed', body: 'Android can deliver a calendar or desk reminder even when the app is closed and the phone is offline. A closed browser tab cannot. Medicine prompts wait in the LifeWell inbox on both.'},
      {id: 'permissions', to: '/platforms/android', label: 'Permissions on Android', body: 'Android asks for one when you first use what needs it, never at start. Refuse the microphone and you can still type; refuse the camera and you can still pick a photo.'},
    ],
  },
  {
    id: 'record',
    title: 'Where your record lives',
    lede: 'Four places hold parts of it. The guides below name each one, and say what LifeWell does not claim.',
    layout: 'links',
    items: [
      {id: 'where', to: '/your-data/where-it-lives', label: 'The database, your Drive, our storage and the device', body: 'Entries live in the database, encrypted in transit and at rest by its provider and read as you. Photos live in your own Drive, and a Speak it recording in our own storage. App lock and the quick logs that wait for a connection stay on the device. None of it is end-to-end encrypted.'},
      {id: 'privacy', to: '/concepts/privacy-and-security', label: 'Privacy and security', body: 'Google-only sign-in, optional two-step sign-in, the device lock and its limits, and the services that process anything at all, named.'},
      {id: 'offline', to: '/concepts/offline-and-sync', label: 'Offline', body: 'When the connection drops, a full-screen message holds the page. With Keep working offline on, water, mood, steps, a cycle day and an episode of a condition can wait on the device and are sent when the connection returns; everything else needs the service.'},
      {id: 'export', to: '/your-data/export', label: 'Export', body: 'A chosen date range as JSON or CSV, or a PDF summary. Each table is capped at 5,000 rows an export, and a JSON file names every table that reached it.'},
      {id: 'delete', to: '/your-data/delete', label: 'Delete', body: 'Remove one area and keep the rest, or delete the whole live account. Encrypted manual backups may keep an earlier copy until they rotate.'},
    ],
  },
  {
    id: 'problems',
    title: 'If something is not working',
    lede: 'The questions that reach the contact page most, and the guide that answers each one.',
    layout: 'links',
    items: [
      {id: 'photo', to: '/domains/memories', label: 'A photo will not attach', body: 'Photos need Google Drive connected first. If the connection was removed in your Google account, connect it again from the memories screen.'},
      {id: 'feed', to: '/developers/calendar-feeds', label: 'A date is missing from my calendar app', body: 'Your calendar app decides when it checks a feed, and Google Calendar can take hours. A change in LifeWell appears there on its next check.'},
      {id: 'link', to: '/domains/sharing', label: 'A shared link stopped opening', body: 'A link stops on the last day you gave it, or when you revoke it. Open Links, under Sharing: one that has ended is listed there with the date it stopped.'},
      {id: 'offline', to: '/concepts/offline-and-sync', label: 'The app says it is offline', body: 'The message lifts by itself once a real request reaches the app again, and the page carries on without reloading.'},
      {id: 'language', to: '/concepts/language-and-units', label: 'The language or units are wrong', body: 'Language and units are separate settings. Change the language from the menu at the top of any page, and units in Settings, under Preferences.'},
      {id: 'export', to: '/your-data/export', label: 'An export looks short', body: 'A table stops at 5,000 rows an export. Export a shorter date range, or several, to take a long history out in full.'},
      {id: 'contact', to: `${APP}/contact`, label: 'Something else', body: 'Write through the contact page on the LifeWell site. Say what you pressed and what you expected, and leave out anything private.'},
    ],
  },
  {
    id: 'plans',
    title: 'Plans, in short',
    lede: 'Every plan has all seven areas and unlimited entries. Prices are in US dollars, monthly or yearly, and the limits are enforced by the server.',
    layout: 'links',
    items: [
      {id: 'free', to: '/plans', label: 'Free', body: 'Permanent, not a trial: 50 people, 5 GB for photos and files, export at any time and read-only sharing with a doctor or a relative.'},
      {id: 'pro', to: '/plans', label: 'Pro', body: '$9.99 a month or $99.90 a year for one person: unlimited people, 50 GB, and a copy of your record made for you every week, with the link in an email.'},
      {id: 'family', to: '/plans', label: 'Family', body: '$8.99 a seat a month or $89.90 a seat a year, from three seats, with 200 GB between them. Each seat keeps a private record of its own.'},
      {id: 'paying', to: '/plans', label: 'Paying', body: 'On the web a card payment goes through Polar as the reseller; LifeWell never sees the card number. Where the Android app offers a subscription, Google Play handles it.'},
      {id: 'stop', to: '/plans', label: 'If you stop paying', body: 'Your record stays. You return to the Free limits, so nothing new past them can be added, but nothing already recorded is deleted or hidden.'},
    ],
  },
  {
    id: 'languages',
    title: 'Ten languages',
    lede: 'The app, its site and these guides come in English, Simplified Chinese, Hindi, Spanish, Arabic, French, Brazilian Portuguese, Russian, Japanese and Urdu.',
    layout: 'links',
    items: [
      {id: 'choose', to: '/concepts/language-and-units', label: 'Choosing a language', body: 'Use the Language menu at the top of any page. The choice is remembered and follows your account.'},
      {id: 'direction', to: '/concepts/language-and-units', label: 'Right to left', body: 'Arabic and Urdu read from right to left, and the whole layout turns with them, not only the text.'},
      {id: 'units', to: '/concepts/language-and-units', label: 'Units', body: 'Metric or imperial is a choice in Settings, under Preferences, kept apart from the language, so reading in English never decides how you weigh yourself.'},
    ],
  },
  {
    id: 'limits',
    title: 'What LifeWell does not do',
    lede: 'Said here once, so no guide has to bury it. Each line links to the guide that explains the limit.',
    layout: 'links',
    items: [
      {id: 'iphone', to: '/platforms/ios', label: 'No iPhone app', body: 'iOS was removed in July 2026. On an iPhone, the web app in Safari is the same application.'},
      {id: 'diagnosis', to: '/domains/health', label: 'No diagnosis', body: 'LifeWell records what you enter. It does not diagnose anything, decide whether a reading is safe or give medical advice.'},
      {id: 'relatives', to: '/domains/people', label: 'No search for relatives', body: 'The family tree holds the people and relationships you add. It does not search public records or use DNA.'},
      {id: 'encryption', to: '/concepts/privacy-and-security', label: 'No end-to-end encryption', body: 'Your record is encrypted in transit and at rest by the database provider, and every read runs as you. It is not end-to-end encrypted.'},
      {id: 'booking', to: '/domains/everyday', label: 'No booking', body: 'An appointment keeps what you arranged elsewhere, with your questions and what to bring. LifeWell does not book anything for you.'},
      {id: 'cache', to: '/concepts/offline-and-sync', label: 'No offline app', body: 'Pages are not saved on the device. On the web a closed tab needs a connection to open again; the Android app opens without one and says that it is offline.'},
    ],
  },
  {
    id: 'tasks',
    title: 'Common tasks, and where they live in the app',
    lede: 'The paths below are the ones the guides use. Each guide walks through the screen in full, including what happens when something goes wrong.',
    layout: 'links',
    items: [
      {id: 'feed', to: '/developers/calendar-feeds', label: 'Put your dates in another calendar', body: 'Open Settings, then Other apps, then Calendar feeds, and choose Make a feed. Copy the address and subscribe to it from Google Calendar, Apple Calendar or Outlook.'},
      {id: 'medications', to: '/domains/sharing', label: 'Show your medications to a doctor', body: 'Start a link from the medications page itself, or from Links, under Sharing. The doctor opens a read-only page, and you end the link when the visit is over.'},
      {id: 'revoke', to: '/domains/sharing', label: 'See everything you have shared', body: 'Open Sharing. Its first page lists every connected person and every open link in one place, and Sharing controls has a Revoke beside each link.'},
      {id: 'twoStep', to: '/developers/two-step-sign-in', label: 'Turn on two-step sign-in', body: 'Open Settings, then Security, then Two-step sign-in, and scan the code with an authenticator app. Keep the recovery codes somewhere other than the phone.'},
      {id: 'assistant', to: '/developers/mcp', label: 'Connect Claude or ChatGPT', body: 'Open Settings, then Other apps, then AI assistants. The address has a copy button, and you choose which parts of your record the assistant may read or change.'},
      {id: 'deleteArea', to: '/your-data/delete', label: 'Remove one area', body: 'Open Settings, then Your data. Export sits above delete on that screen, on purpose, so a copy is one press away before anything goes.'},
      {id: 'deleteAll', to: '/your-data/delete', label: 'Delete the whole account', body: 'From Your data, take a copy first, then choose Delete account and type DELETE to confirm. You are signed out when it finishes.'},
    ],
  },
  {
    id: 'words',
    title: 'Words the guides use',
    lede: 'A few of them mean something narrower here than they do anywhere else.',
    layout: 'terms',
    items: [
      {id: 'record', term: 'Record', body: 'Everything you have written down in LifeWell, across every area. It is your own record, not a clinical one.'},
      {id: 'entry', term: 'Entry', body: 'One thing written down: a reading, a note, a memory, a mood.'},
      {id: 'area', term: 'Area', body: 'One of the seven parts of a life LifeWell holds. Six can be switched off.'},
      {id: 'connection', term: 'Connection', body: 'A link between two accounts, made by invitation. It carries nothing until you share an item through it.'},
      {id: 'shareLink', term: 'Share link', body: 'A long, unguessable address for a tracker, your medications or a tree. Anyone holding it can open it until it runs out or you end it.'},
      {id: 'speakIt', term: 'Speak it', body: 'Saying something out loud so LifeWell can propose records from it. Nothing joins your record until you have read the proposals and pressed Save what I kept.'},
      {id: 'seat', term: 'Seat', body: 'One person\'s place on a Family plan, with a private record of their own that the payer cannot read.'},
      {id: 'scope', term: 'Scope', body: 'The part of your record an access key, an assistant or a feed may read, and whether a key or an assistant may also change something there. You choose it when you make one, and you can stop each on its own.'},
    ],
  },
  {
    id: 'developers',
    title: 'For developers',
    lede: 'LifeWell has an open platform. Everything on it acts as one signed-in person, reaches only what that person allowed, and has limits written on the plans page.',
    layout: 'links',
    items: [
      {id: 'api', to: '/developers/api', label: 'The API', body: 'Read and write your own record over HTTPS with an access key. The guide covers the address, the paging and the daily request limits, and an OpenAPI file lists every route.'},
      {id: 'auth', to: '/developers/authentication', label: 'Access keys', body: 'How a key is made and scoped, why delete is never implied by write, and the 10-minute rule for showing a key again.'},
      {id: 'webhooks', to: '/developers/webhooks', label: 'Webhooks', body: 'Signed messages to your own server when something in your record changes, with retries and a delivery log.'},
      {id: 'mcp', to: '/developers/mcp', label: 'The MCP server', body: 'Connect Claude or ChatGPT on LifeWell\'s own connect page and ask about your record in your own words.'},
      {id: 'twoStep', to: '/developers/two-step-sign-in', label: 'Two-step sign-in', body: 'A six-digit code from an authenticator app on top of Google, recovery codes, and what to do when you change phones.'},
    ],
  },
  {
    id: 'reading',
    title: 'Finding your way around these guides',
    lede: 'Four ways in when the sidebar is not enough, each of them free to use without an account.',
    layout: 'links',
    items: [
      {id: 'search', to: '/search', label: 'Search', body: 'The search box at the top looks through the guides, the blog and these pages in your browser, and opens the page you pick with your words highlighted.'},
      {id: 'sitemap', to: '/sitemap', label: 'Every page in one list', body: 'The sitemap page lists every guide, comparison and post in one place, which helps when you know roughly what you need but not where it sits.'},
      {id: 'blog', to: '/blog', label: 'The blog and its feed', body: 'Longer pieces on why LifeWell works the way it does. The RSS feed carries each new post to any feed reader you already use.'},
      {id: 'llms', to: 'pathname:///llms.txt', label: 'For AI assistants', body: 'Some AI assistants read two plain-text files: llms.txt is a short list of these guides, and llms-full.txt holds their full text. They make no difference to Google search and change nothing in the app.'},
    ],
  },
];

/** The closing paragraph: how the guides are kept. */
export const HOME_KEEPING = {
  title: {id: 'home.guide.keeping.title', message: 'How these guides are kept'},
  body: {
    id: 'home.guide.keeping.body',
    message:
      'The guides are written by the LifeWell team in ten languages and published under CC BY 4.0. Every page shows the date it last changed and links to its own source on GitHub, where a correction can be suggested. When a guide and the app disagree, the app is right, and the guide is the one to fix.',
  },
} as const;

/** The translate() id of one field of a section or item. */
export function guideId(section: string, item: string | null, field: string): string {
  return item === null ? `home.guide.${section}.${field}` : `home.guide.${section}.${item}.${field}`;
}
