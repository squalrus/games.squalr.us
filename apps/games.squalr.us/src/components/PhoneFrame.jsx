// An app screenshot inside a phone shell. The screenshots have no status bar, so the shell adds one
// and crops the same amount off the bottom. `top` matches the bar to the screenshot's top edge:
// "header" for the app's dark header, "page" for screens scrolled past it.
export default function PhoneFrame({ src, alt, top = 'page' }) {
  return (
    <div className="phone">
      <div className="phone-shell">
        <div className={`phone-screen phone-screen--${top}`}>
          <div className="phone-bar" aria-hidden="true">
            <span>9:41</span>
            <i></i>
            <svg viewBox="0 0 26 12" fill="none">
              <rect x="0.75" y="0.75" width="21.5" height="10.5" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <rect x="3" y="3" width="17" height="6" rx="1.4" fill="currentColor" />
              <rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" />
            </svg>
          </div>
          <img src={src} alt={alt} width="780" height="1688" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  );
}
