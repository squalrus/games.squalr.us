import DocPage from '../components/DocPage.jsx';
import { useSeo } from '../lib/seo.js';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy — Squalrus Games',
    description: "Squalrus Games' privacy policy, covering all our games: what each one collects, why, how long we keep it, and how to have it deleted.",
    path: '/privacy',
  });

  return (
    <DocPage crumb="Legal" title="Privacy Policy" meta="Last updated: December 24, 2026">

      <p>SQUALRUS GAMES LLC ("we", "us") publishes games including Spored, Chogots and Infinity Space (each, a "Game"). This policy explains what data each Game collects, why, how long we keep it, and how to have it deleted.</p>

      <h2>The short version</h2>
      <ul>
        <li><strong>No ads</strong> in any of our Games.</li>
        <li><strong>Spored</strong> needs an account to check in, and uses your location when you do. It's free to play. See <a href="https://tryspored.com/privacy">Spored's privacy policy</a>.</li>
        <li><strong>Chogots and Infinity Space</strong> have no accounts and no in-app purchases, and don't ask for your name, email, contacts, location or advertising ID.</li>
        <li><strong>Infinity Space</strong> collects nothing. Your progress stays on your device.</li>
        <li><strong>Chogots</strong> uploads your save, gameplay events, error reports and basic device info under a random anonymous ID while its Online setting is on (the default). Turning Online off stops this and deletes your online data. See <a href="https://chogots.com/privacy">Chogots' privacy policy</a>.</li>
      </ul>

      <h2>Spored</h2>
      <p>Spored's full privacy policy is at <a href="https://tryspored.com/privacy">tryspored.com/privacy</a>, and it's the one that applies when you use Spored. In short:</p>
      <ul>
        <li><strong>An account is needed to check in.</strong> Signing up collects your email address and a password, or the name, email and profile photo that Google or Microsoft shares when you sign in with them. You can browse without an account.</li>
        <li><strong>Location, only when you check in.</strong> Spored uses your location when you open the Check in page and when you check in, to confirm you're there. It doesn't track you in the background.</li>
        <li><strong>Profiles are public by default.</strong> Other people can see a public profile's badges and check-in count, and where you're checked in now. You can switch to private in Account settings.</li>
        <li><strong>Analytics.</strong> Spored uses Google Analytics, which doesn't receive your precise check-in location.</li>
        <li><strong>Payments.</strong> Playing is free. The only purchase is an optional one-time upgrade for people who run a neighborhood, handled by Stripe.</li>
        <li><strong>Deletion:</strong> delete your account in Account settings, or email <a href="mailto:hello@tryspored.com">hello@tryspored.com</a>.</li>
      </ul>

      <h2>Infinity Space</h2>
      <p>Infinity Space doesn't collect personal information or send anything to us or any third party. It saves your progress and statistics on your device only.</p>

      <h2>Chogots</h2>
      <p>Chogots' full privacy policy is at <a href="https://chogots.com/privacy">chogots.com/privacy</a>. In short:</p>
      <ul>
        <li><strong>No account, no personal information.</strong> Each install gets a random anonymous ID. Chogots doesn't collect your name, email address, contacts, location or advertising ID.</li>
        <li><strong>Settings → Online, on by default.</strong> While it's on, Chogots uploads your save (including your chogot's name), gameplay events, error reports and basic device info, and friend features work. Turning it off stops anything leaving your device and deletes your online data from our server, keeping only your anonymous share of community totals.</li>
        <li><strong>Friends are optional.</strong> Friends you accept see your chogot's name, species, stage and level, can visit its room, and can send you pre-written messages and gifts.</li>
        <li><strong>The leaderboard is opt-in.</strong> Only if you turn on Settings → Leaderboard are your chogot's name and stats shown publicly on chogots.com.</li>
        <li><strong>Deletion:</strong> turn Online off in the app, or email <a href="mailto:games@squalr.us">games@squalr.us</a>.</li>
        <li><strong>Where it's stored:</strong> Supabase, Inc. hosts Chogots' online data in the United States, on our behalf, encrypted in transit.</li>
      </ul>

      <h2>When you contact us</h2>
      <p>If you contact us directly (for example, by email), we receive whatever information you choose to include in that message, such as your email address and its contents. We use this only to respond to you.</p>

      <h2>Our website</h2>
      <p>This website uses Google Analytics to count visits and see which pages are read. Google collects this under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">its own privacy policy</a>.</p>

      <h2>Third-party services</h2>
      <p>Spored's service providers are listed in <a href="https://tryspored.com/privacy">its privacy policy</a>. Apart from Supabase for Chogots, our other Games don't integrate any advertising, analytics or in-app purchase services. If that changes for a Game, we'll update this policy first, and the relevant store listing (Google Play, Microsoft Store, Steam, or Nintendo eShop) will disclose the change as that platform requires.</p>
      <p>Distribution platforms themselves (e.g. Google Play, Steam) may collect data under their own privacy policies, independent of anything described here.</p>

      <h2>Children's privacy</h2>
      <p>We don't knowingly collect personal information from children under 13. Spored accounts are for ages 13 and over. Chogots' data is tied only to a random anonymous ID, not to a name, email address or other contact details. Chogots is rated for ages 13 and over, and players under 13 shouldn't use its online features. If you believe a child has sent us personal information, for example in an email, contact us and we'll delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as our Games evolve. We'll post changes on this page with an updated revision date, before any change in what a Game collects takes effect.</p>

      <h2>Contact</h2>
      <p>Send questions about this policy, or data deletion requests, to <a href="mailto:games@squalr.us">games@squalr.us</a>.</p>
    </DocPage>
  );
}
