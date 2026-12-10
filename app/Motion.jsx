'use client';

import { useEffect, useRef } from 'react';

const easing = 'cubic-bezier(.22, 1, .36, 1)';
const revealTargets = '.services h2, .cards article, .process h2, .process li, .showcase h2, .showcaseGrid article, .pricing h2, .planCard, #builder h2, .plannerFrame, .faq h2, .faq details';

function smoothWheel() {
  let frame = 0;
  let target = 0;
  let written = 0;
  let position = 0;
  let lastTime = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function tick(time) {
    const current = window.scrollY;
    if (Math.abs(current - written) > 2) {
      stop();
      return;
    }
    const elapsed = Math.min(time - lastTime, 40);
    lastTime = time;
    const remaining = target - position;
    position = Math.abs(remaining) < 1.5 ? target : position + remaining * (1 - Math.exp(-elapsed / 165));
    window.scrollTo({ top: position, behavior: 'instant' });
    written = window.scrollY;
    frame = position === target ? 0 : requestAnimationFrame(tick);
  }

  function onWheel(event) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    for (let element = event.target; element instanceof HTMLElement && element !== document.body; element = element.parentElement) {
      if (element.matches('input, textarea, select, [contenteditable=true]') ||
          (element.scrollHeight > element.clientHeight && /auto|scroll/.test(getComputedStyle(element).overflowY))) return;
    }
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (!max) return;
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    const current = window.scrollY;
    if (frame && Math.abs(current - written) > 2) stop();
    const base = frame ? target : current;
    target = Math.max(0, Math.min(max, base + event.deltaY * scale * .82));
    event.preventDefault();
    if (!frame) {
      written = current;
      position = current;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  window.addEventListener('resize', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('resize', stop);
  };
}

export default function Motion() {
  const loader = useRef(null);
  const counter = useRef(null);
  const pendingIntro = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const overlay = loader.current;
    const count = counter.current;
    const root = document.documentElement;
    pendingIntro.current ??= root.hasAttribute('data-show-intro');
    let dispose = () => {};


    function sync() {
      dispose();
      if (preference.matches) {
        delete root.dataset.showIntro;
        return;
      }

      const animations = new Set();
      const play = (element, frames, options) => {
        const animation = element.animate(frames, options);
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        return animation;
      };

      function revealHero(event) {
        if (event.target !== overlay || event.animationName !== 'siteIntroOut') return;
        overlay.hidden = true;

        const banner = document.querySelector('.hero');
        if (!banner) return;
        play(banner, [
          { clipPath: 'inset(0 0 19% 0 round 0 0 28px 28px)', opacity: .6 },
          { clipPath: 'inset(0 0 0 0 round 0)', opacity: 1 }
        ], { duration: 1250, easing });

        banner.querySelectorAll('.heroInner > *').forEach((element, index) => {
          play(element, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }],
            { duration: 1050, delay: 110 + index * 100, fill: 'backwards', easing });
        });
        const art = banner.querySelector('.art');
        if (art) play(art, [
          { opacity: 0, scale: '.82', translate: '55px 24px', rotate: '-5deg' },
          { opacity: 1, scale: '1', translate: '0 0', rotate: '0deg' }
        ], { duration: 1550, delay: 100, fill: 'backwards', easing });
      }

      overlay.addEventListener('animationend', revealHero);

      let loadingFrame = 0;
      if (pendingIntro.current) {
        overlay.hidden = false;
        delete root.dataset.showIntro;
        overlay.classList.remove('siteIntroExit');
        const start = performance.now();

        function updateProgress(time) {
          const elapsed = time - start;
          const ready = document.readyState === 'complete' || elapsed > 2350;
          const progress = ready ? Math.min(1, elapsed / 1500) : Math.min(.88, elapsed / 1500);
          overlay.style.setProperty('--load-progress', progress);
          count.textContent = Math.floor(progress * 100) + '%';
          if (progress < 1) {
            loadingFrame = requestAnimationFrame(updateProgress);
          } else {
            overlay.classList.add('siteIntroExit');
            pendingIntro.current = false;
          }
        }

        loadingFrame = requestAnimationFrame(updateProgress);
      }

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          play(entry.target, [{ opacity: .45, translate: '0 28px' }, { opacity: 1, translate: '0 0' }],
            { duration: 1050, easing });
          observer.unobserve(entry.target);
        });
      }, { threshold: .14 });
      document.querySelectorAll(revealTargets).forEach(element => observer.observe(element));

      const sculpture = document.querySelector('.objectStack');
      const hero = document.querySelector('.hero');
      let artFrame = 0;
      function onScroll() {
        if (artFrame) return;
        artFrame = requestAnimationFrame(() => {
          artFrame = 0;
          const distance = Math.min(window.scrollY, hero.offsetHeight);
          sculpture.style.translate = '0 ' + distance * .15 + 'px';
        });
      }
      if (hero && sculpture) {
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }

      const stopWheel = smoothWheel();
      dispose = () => {
        overlay.removeEventListener('animationend', revealHero);
        observer.disconnect();
        animations.forEach(animation => animation.cancel());
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(artFrame);
        cancelAnimationFrame(loadingFrame);
        sculpture?.style.removeProperty('translate');
        overlay.hidden = true;
        stopWheel();
      };
    }

    sync();
    preference.addEventListener('change', sync);
    return () => {
      dispose();
      preference.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div ref={loader} className="siteIntro" hidden aria-hidden="true">
      <div className="introBrand"><span className="introMark" /><strong>DORMIENT <small>DIGITAL</small></strong></div>
      <span className="introCount" ref={counter}>0%</span>
      <div className="introTrack"><span /></div>
    </div>
  );
}
