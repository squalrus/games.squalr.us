import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const NAV = [
  { to: '/#live', label: 'Out now' },
  { to: '/#totals', label: 'Totals' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/#game', label: 'The game' },
];

// React Router doesn't scroll on navigation: jump to the #section if there is one, else the top.
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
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

export default function Layout() {
  useScrollOnNavigate();
  const year = new Date().getFullYear();

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            <img src="/icon.png" alt="" width="32" height="32" />
            <span>Chogots</span>
          </Link>
          <nav className="site-nav" aria-label="Sections">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to}>{n.label}</Link>
            ))}
          </nav>
          <Link to="/#get" className="px-btn px-btn--small">Get it</Link>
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
