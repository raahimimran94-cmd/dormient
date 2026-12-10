import Motion from './Motion';
import './style.css';
import './polish.css';
export const metadata = {title:'Dormient Digital — Websites, stores and software',description:'Explore our services and build a project brief with Dormient Digital.'};
const prepareIntro = `(() => {
  const entry = performance.getEntriesByType('navigation')[0];
  if (entry?.type === 'reload') {
    if ('scrollRestoration' in history) {
      const previous = history.scrollRestoration;
      history.scrollRestoration = 'manual';
      window.addEventListener('pageshow', () => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        requestAnimationFrame(() => { history.scrollRestoration = previous; });
      }, { once: true });
    }
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if ((entry && entry.type === 'back_forward') || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.dataset.showIntro = '';
  setTimeout(() => { delete document.documentElement.dataset.showIntro; }, 3300);
})();`;

export default function Layout({children}) {return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: prepareIntro }} /></head><body><Motion />{children}</body></html>}
