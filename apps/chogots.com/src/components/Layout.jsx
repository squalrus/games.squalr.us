import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const NAV = [
  { to: '/#live', label: 'Out now' },
  { to: '/#totals', label: 'Totals' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/#game', label: 'The game' },
];

// React Router doesn't scroll on navigation: jump to the #section if there is one, else the top.
// A navigation with state { keepScroll: true } (like a leaderboard tab) stays put.
function useScrollOnNavigate() {
  const { pathname, hash, key, state } = useLocation();
  const keep = state?.keepScroll;
  useEffect(() => {
    if (keep) return;
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);
}

// On phones the nav collapses behind a toggle; close it on navigation and on Escape.
function useMenu() {
  const [open, setOpen] = useState(false);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash, key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return [open, setOpen];
}

export default function Layout() {
  useScrollOnNavigate();
  const [open, setOpen] = useMenu();
  const year = new Date().getFullYear();

  return (
    <>
      <header className={`site-header${open ? ' menu-open' : ''}`}>
        <div className="site-header-inner">
          <Link to="/" className="brand">
            <img src="/icon.png" alt="" width="32" height="32" />
            <span>Chogots</span>
          </Link>
          <nav id="site-nav" className="site-nav" aria-label="Sections">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>{n.label}</Link>
            ))}
          </nav>
          <Link to="/#get" className="px-btn px-btn--small">Get it</Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 10 10" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
              {open
                ? <path d="M1 1h2v1h-2zM2 2h2v1h-2zM3 3h1v1h-1zM4 4h2v2h-2zM6 3h1v1h-1zM6 2h2v1h-2zM7 1h2v1h-2zM3 6h1v1h-1zM2 7h2v1h-2zM1 8h2v1h-2zM6 6h1v1h-1zM6 7h2v1h-2zM7 8h2v1h-2z"/>
                : <path d="M1 2h8v1h-8zM1 5h8v1h-8zM1 8h8v1h-8z"/>}
            </svg>
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>
            Chogots is made by <a href="https://games.squalr.us">Squalrus Games</a> in Seattle.
            <br />© {year} SQUALRUS GAMES LLC <span className="version">· v{__APP_VERSION__}</span>
          </p>
          <nav className="footer-links" aria-label="Footer">
            <Link to="/privacy">Privacy</Link>
            <a href="https://games.squalr.us/support">Support</a>
            <a href="mailto:games@squalr.us">games@squalr.us</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
