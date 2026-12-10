'use client';

import { useEffect, useRef, useState } from 'react';

const directions = [
  ['Website design', 'Confident and cinematic', 'A strong opening with clear paths for visitors and a focused call to action.', 'Bold and dark'],
  ['Website design', 'Quiet and trustworthy', 'Relaxed typography and generous space for services that need to build trust.', 'Calm and light'],
  ['Online store', 'Bright and ready to sell', 'A bold headline, vivid colour and a storefront that brings products forward.', 'Loud and friendly'],
  ['Brand identity', 'Deep teal', 'A restrained palette with deep teal, slate and soft ivory.', 'Deep teal brand board'],
  ['Brand identity', 'Burnt clay', 'Rust, wine and parchment tones for a warmer visual identity.', 'Burnt clay brand board']
];

export default function Showcase() {
  const stage = useRef(null);
  const section = useRef(null);
  const rail = useRef(null);
  const desktop = useRef(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = rail.current;
    const wrapper = section.current;
    const preference = window.matchMedia('(min-width: 900px) and (min-height: 730px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let travel = 0;

    function syncScroll() {
      frame = 0;
      if (!desktop.current) return;
      const stickyTop = parseFloat(getComputedStyle(stage.current).top);
      track.scrollLeft = Math.min(travel, Math.max(0, stickyTop - wrapper.getBoundingClientRect().top - parseFloat(getComputedStyle(wrapper).paddingTop)));
    }
    function schedule() {
      if (!frame && desktop.current) frame = requestAnimationFrame(syncScroll);
    }
    function updateEdges() {
      const maximum = track.scrollWidth - track.clientWidth;
      wrapper.style.setProperty('--gallery-progress', maximum > 0 ? track.scrollLeft / maximum : 0);
      const start = track.scrollLeft < 3;
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 3;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    }
    function measure() {
      travel = Math.max(0, track.scrollWidth - track.clientWidth);
      desktop.current = preference.matches && travel > 0;
      wrapper.toggleAttribute('data-scroll-gallery', desktop.current);
      wrapper.style.setProperty('--gallery-travel', (desktop.current ? travel : 0) + 'px');
      syncScroll();
      updateEdges();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(track);
    preference.addEventListener('change', measure);
    track.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    measure();
    return () => {
      resize.disconnect();
      preference.removeEventListener('change', measure);
      track.removeEventListener('scroll', updateEdges);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      wrapper.removeAttribute('data-scroll-gallery');
      wrapper.style.removeProperty('--gallery-travel');
    };
  }, []);

  function move(direction) {
    const track = rail.current;
    const first = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const target = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft + direction * (first.offsetWidth + gap)));
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (desktop.current) {
      const stickyTop = parseFloat(getComputedStyle(stage.current).top);
      const start = window.scrollY + section.current.getBoundingClientRect().top + parseFloat(getComputedStyle(section.current).paddingTop) - stickyTop;
      window.scrollTo({ top: start + target, behavior });
    } else {
      track.scrollTo({ left: target, behavior });
    }
  }

  return (
    <section id="showcase" className="showcase showcaseGallery" ref={section}>
      <div className="galleryStage" ref={stage}>
        <div className="wrap galleryHeading">
          <div>
            <p className="eyebrow">DEMO DIRECTIONS</p>
            <h2>Find a look <em>that fits.</em></h2>
          </div>
          <p>Explore website and branding directions we can tailor to your business.</p>
        </div>
        <div className="galleryRail" ref={rail} role="region" aria-label="Website and branding concepts" tabIndex={0}>
          {directions.map(([category, title, description, alt], index) => (
            <article className="galleryCard" key={title}>
              <div className="galleryImage"><img src={'/direction-' + (index + 1) + '.jpeg'} alt={alt} loading="lazy" /></div>
              <div className="galleryCopy"><small>{category}</small><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
        <div className="wrap galleryControls" aria-label="Gallery controls">
          <span className="galleryRange" aria-hidden="true"><i /></span>
          <button type="button" aria-label="Previous concepts" disabled={edges.start} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next concepts" disabled={edges.end} onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
