// Google Analytics 4, loaded only in production builds and only when VITE_GA_ID is set
// (apps/chogots.com/.env). GA4's enhanced measurement records client-side route changes.
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID;
  if (!import.meta.env.PROD || !id) return;

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
}
