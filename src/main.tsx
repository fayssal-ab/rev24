import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// fonts served by the site itself (no third-party request, cached by the service worker)
import '@fontsource-variable/figtree';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/geist-mono/400.css';
import '@fontsource/geist-mono/600.css';
import '@fontsource/anton/400.css';
import '@fontsource/bungee/400.css';
import './index.css';
import { App } from './App';
import { useStore } from './store/store';
import { reloadOnce, RootErrorBoundary } from './components/RouteErrorBoundary';
import { initAuth } from './auth/auth';
import { hardReset } from './lib/appUpdate';

// a lazily-loaded page from an older build is missing on the server → reload to get the fresh files
// Let failed imports reject so React.lazy never receives an undefined module.
window.addEventListener('vite:preloadError', () => {
  reloadOnce();
});

// after a repair the address carries ?v=…: remove it
if (new URLSearchParams(window.location.search).has('v')) {
  const u = new URL(window.location.href);
  u.searchParams.delete('v');
  window.history.replaceState(null, '', u.pathname + u.search + u.hash);
}
// old links (group22.dev/#/m/data) keep working: move the route out of the hash before the router starts
if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', window.location.hash.slice(1) || '/');

const s = useStore.getState();
document.documentElement.classList.toggle('dark', s.theme === 'dark');
document.documentElement.lang = s.lang === 'dar' ? 'ar-MA' : s.lang;

initAuth();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>
);

/**
 * Updates without Ctrl+Shift+R: the service worker is checked for a new version at start-up, every minute and
 * whenever the tab / installed app comes back to the foreground; the new one takes over at once (skipWaiting +
 * clientsClaim) and the page reloads a single time to run the new code.
 */
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // first install: nothing old to replace
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  import('virtual:pwa-register')
    .then(({ registerSW }) =>
      registerSW({
        immediate: true,
        onRegisteredSW(_url, reg) {
          if (!reg) return;
          const check = () => navigator.onLine && document.visibilityState === 'visible' && void reg.update().catch(() => undefined);
          setInterval(check, 60_000);
          document.addEventListener('visibilitychange', check);
          window.addEventListener('focus', check);
          watchVersion(reg);
        }
      })
    )
    .catch(() => watchVersion());
}
if (!('serviceWorker' in navigator) && import.meta.env.PROD) watchVersion();


/**
 * Second safety net, independent of the browser's service-worker checks: /version.json (never cached) holds the id of
 * the build that is online. When it differs from the running one, update the service worker and reload once.
 */
function watchVersion(reg?: ServiceWorkerRegistration) {
  let busy = false;
  const check = async () => {
    if (busy || !navigator.onLine || document.visibilityState !== 'visible') return;
    busy = true;
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
      const online = r.ok ? ((await r.json()) as { build?: string }).build : undefined;
      if (online && online !== __BUILD_ID__) {
        const key = 'g22-version-reload';
        if (sessionStorage.getItem(key) === online) {
          // a normal reload did not bring the new version (stuck service worker / caches): repair once per build
          if (localStorage.getItem('g22-hard-reset') !== online) {
            localStorage.setItem('g22-hard-reset', online);
            await hardReset();
          }
          return;
        }
        sessionStorage.setItem(key, online);
        await reg?.update().catch(() => undefined);
        // give the new service worker a moment to take over, then load the new version
        await new Promise((ok) => setTimeout(ok, 1500));
        window.location.reload();
      }
    } catch {
      /* offline or server busy: next time */
    } finally {
      busy = false;
    }
  };
  void check();
  setInterval(check, 60_000);
  document.addEventListener('visibilitychange', check);
}
