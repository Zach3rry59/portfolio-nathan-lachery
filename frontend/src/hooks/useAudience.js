import { useEffect, useRef } from 'react';
import { publicSite } from '../../../shared/public-pages.js';
import { request } from '../services/api.js';

function actionFor(target) {
  if (target.closest('.contact-form-trigger')) return 'contactForm';
  const link = target.closest('a[href]');
  if (!link) return null;
  const url = new URL(link.href);
  if (url.origin === location.origin && ['/cv/dev.pdf', '/cv/industrie.pdf'].includes(url.pathname)) return 'cv';
  if (url.href === 'https://www.linkedin.com/in/nathan-lachery/') return 'linkedin';
  if (url.href === 'https://cert.efset.org/ZL3F62') return 'certificate';
  if (url.protocol === 'mailto:') return 'email';
  return null;
}

export function useAudience() {
  const counted = useRef(false);
  useEffect(() => {
    const path = location.pathname.replace(/\/$/, '') || '/';
    const entry = { '/': 'home', '/dev': 'dev', '/maintenance': 'maintenance' }[path];
    if (!entry || location.origin !== publicSite || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    const send = event => {
      void request('/audience', { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
        keepalive: true, body: JSON.stringify({ event }) }).catch(() => {});
    };
    function visible() {
      if (counted.current || document.visibilityState !== 'visible') return;
      counted.current = true;
      send(entry);
    }
    function click(event) {
      if (!event.isTrusted || (event.type === 'auxclick' && event.button !== 1)) return;
      const action = actionFor(event.target);
      if (action) send(action);
    }
    visible();
    document.addEventListener('visibilitychange', visible);
    document.addEventListener('click', click, true);
    document.addEventListener('auxclick', click, true);
    return () => {
      document.removeEventListener('visibilitychange', visible);
      document.removeEventListener('click', click, true);
      document.removeEventListener('auxclick', click, true);
    };
  }, []);
}
