import {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {RosterOnEveryPage} from '@site/src/data/ecosystemRoster';
import ProductCard from './ProductCard';
import {ecosystemWords} from './words';

/** Carousel rendered once by the shared Docusaurus footer. */
export default function EcosystemShowcase() {
  const words = ecosystemWords();
  const {cards} = usePluginData('ecosystem-copy') as RosterOnEveryPage;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [offscreen, setOffscreen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) {
      setOffscreen(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stopped = paused || hovered || focused || hidden || offscreen || reducedMotion;
  useEffect(() => {
    if (stopped) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % cards.length), 10_000);
    return () => window.clearInterval(timer);
  }, [stopped, cards.length]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!track || !slide) return;
    // Only the track moves. `scrollIntoView` also moved the page, under somebody who was reading above the band.
    const from = track.getBoundingClientRect();
    const to = slide.getBoundingClientRect();
    const rtl = document.documentElement.dir === 'rtl';
    track.scrollBy({left: rtl ? to.right - from.right : to.left - from.left, behavior: reducedMotion ? 'auto' : 'smooth'});
  }, [index, reducedMotion]);

  return (
    <section ref={sectionRef} className="ecosystem-showcase" data-later="" aria-label={words.showcase} aria-roledescription={words.carousel}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false);
      }}>
      <div className="container">
        <div className="eco-showcase-heading">
          <div><span className="eco-kicker">{words.kicker}</span><h2>{words.showcase}</h2></div>
          <Link to="/ecosystem" className="eco-action eco-action--quiet">{words.all}</Link>
        </div>
        <ul className="eco-track" ref={trackRef} aria-live={stopped ? 'polite' : 'off'}>
          {cards.map((product) => (
            <li key={product.id} className="eco-slide">
              <ProductCard product={product} compact />
            </li>
          ))}
        </ul>
        <div className="eco-carousel-controls">
          <button type="button" aria-label={words.previous} className="eco-control" data-eco-arrow onClick={() => setIndex((current) => (current - 1 + cards.length) % cards.length)}>←</button>
          <span aria-live="off">{words.count(index + 1, cards.length)}</span>
          <button type="button" aria-label={words.next} className="eco-control" data-eco-arrow onClick={() => setIndex((current) => (current + 1) % cards.length)}>→</button>
          <button type="button" className="eco-control eco-control--pause" onClick={() => setPaused((value) => !value)}
            aria-label={paused ? words.play : words.pause} aria-pressed={paused}>
            {paused ? words.playLabel : words.pauseLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
