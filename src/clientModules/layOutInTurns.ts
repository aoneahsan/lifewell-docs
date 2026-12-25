/**
 * Gives every block that waits below the first screens (`data-later`, its rule is in `src/css/custom.css`) its true size
 * once the page answers, a few at a time, so that no turn keeps a phone busy. Without a script the browser does the same
 * by itself, whenever somebody comes near a block.
 */
type Place = {readonly hash: string};

const WAITING = '[data-later]:not([data-laid-out])';

/** Milliseconds one turn may take here. A phone needs about four times as long, still less than a press would notice. */
const TURN = 6;

function layOut(block: HTMLElement): void {
  block.dataset.laidOut = '';
}

/** All of them now: somebody goes to a place further down, and it must not move under them. */
function layOutAll(hash = ''): void {
  const waiting = document.querySelectorAll<HTMLElement>(WAITING);
  waiting.forEach(layOut);
  if (waiting.length > 0 && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
}

function whenIdle(work: () => void): void {
  if ('requestIdleCallback' in window) window.requestIdleCallback(work);
  else setTimeout(work, 50);
}

function takeTurn(): void {
  const end = performance.now() + TURN;
  for (const block of document.querySelectorAll<HTMLElement>(WAITING)) {
    layOut(block);
    // Asking for the height makes the browser do the work inside this turn, where it is counted.
    if (block.offsetHeight >= 0 && performance.now() > end) break;
  }
  if (document.querySelector(WAITING)) whenIdle(takeTurn);
}

/** The browser puts a reloaded page back where it was read. */
function start(): void {
  if (window.scrollY > 0) layOutAll();
  else whenIdle(takeTurn);
}

/** Docusaurus calls this after every page change, the first page included. */
export function onRouteDidUpdate({location, previousLocation}: {location: Place; previousLocation: Place | null}): void {
  if (previousLocation || location.hash) layOutAll(location.hash);
  else if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, {once: true});
}
