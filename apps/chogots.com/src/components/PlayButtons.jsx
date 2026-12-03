// Open testing on Google Play. On Android the store listing opens the Play app and offers the
// test build directly; elsewhere the web opt-in page lets people join with their Google account.
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.SqualrusGames.Chogots';
export const TESTING_URL = 'https://play.google.com/apps/testing/com.SqualrusGames.Chogots';

const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);

export default function PlayButtons({ dark = false }) {
  return (
    <>
      <div className="cta-row">
        <a className={`px-btn${dark ? ' px-btn--light' : ''}`} href={isAndroid ? PLAY_URL : TESTING_URL} target="_blank" rel="noopener noreferrer">
          {isAndroid ? 'Get it on Google Play' : 'Join the test'}
        </a>
        <a className={`px-btn px-btn--outline${dark ? ' px-btn--light' : ''}`} href={isAndroid ? TESTING_URL : PLAY_URL} target="_blank" rel="noopener noreferrer">
          <span>{isAndroid ? 'Join on the web' : 'View on Google Play'}</span>
        </a>
      </div>
      <p className="cta-note">
        {isAndroid
          ? 'Open testing on Android. Install it from Google Play. Anyone can join.'
          : 'Open testing on Android. Join with your Google account, then install it on your phone.'}
      </p>
    </>
  );
}
