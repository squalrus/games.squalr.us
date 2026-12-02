import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo.js';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy — Chogots',
    description: 'What Chogots and chogots.com collect, why, how long we keep it, and how to have it deleted.',
    path: '/privacy',
  });

  return (
    <article className="doc">
      <div className="crumb"><Link to="/">Chogots</Link> ▸ Legal</div>
      <h1>Privacy Policy</h1>
      <p className="doc-meta">Last updated: December 1, 2026</p>

      <p>SQUALRUS GAMES LLC ("we", "us") makes Chogots (the "Game") and runs chogots.com (this "Website"). This policy explains what the Game and this Website collect, why, how long we keep it, and how to have it deleted. For our other games, see the <a href="https://games.squalr.us/privacy">Squalrus Games privacy policy</a>.</p>

      <h2>The short version</h2>
      <ul>
        <li><strong>No account, no ads, no in-app purchases.</strong> Chogots doesn't ask for your name, email, contacts, location or advertising ID.</li>
        <li><strong>Chogots uploads</strong> your save, gameplay events, error reports and basic device info under a random anonymous ID, so we can see how the game is played, fix problems, and show anonymous chogots and community totals on this Website. This is always on.</li>
        <li><strong>This Website</strong> uses Google Analytics.</li>
      </ul>

      <h2>No account, no personal information</h2>
      <p>Chogots has no account or login. The first time it goes online, each install gets a random anonymous ID from our backend provider (Supabase anonymous sign-in). Everything Chogots uploads is stored under that ID. We don't collect your name, email address, contacts, location or advertising ID.</p>

      <h2>What Chogots uploads</h2>
      <ul>
        <li><strong>Your save file:</strong> your chogot's name (the one you chose), its needs, stats, inventory, room and history.</li>
        <li><strong>Gameplay events:</strong> when sessions start and end and how long they last, care actions (feeding, petting, cleaning and so on), shop purchases made with in-game coins, level-ups, minigame results, and similar.</li>
        <li><strong>Error reports:</strong> error messages and stack traces when something goes wrong in the game.</li>
        <li><strong>Basic device info:</strong> device model, operating system version, app version and platform.</li>
      </ul>
      <p>The save is uploaded at most once every 15 minutes, and only if it's changed. Events are sent in small batches while you play.</p>
      <p>When the game connects, our backend provider's servers see your device's IP address, as with any internet connection, and may record it in their own service logs for security and abuse prevention. We don't store it in the game's data.</p>

      <h2>Why</h2>
      <ul>
        <li><strong>Analytics:</strong> to understand how Chogots is played and to find and fix problems.</li>
        <li><strong>This Website:</strong> to show active chogots and community totals, anonymously (see below).</li>
        <li><strong>Future features:</strong> such as playing with friends. We'll update this policy before any feature shares your data with other players.</li>
      </ul>
      <p>We don't sell this data, use it for advertising, or share it with anyone except the service provider that hosts it.</p>

      <h2>Analytics is always on</h2>
      <p>Chogots doesn't have a setting to turn analytics off. Playing Chogots means the data above is collected (if your device is offline, it's sent the next time it's online). You can have it deleted at any time, as described below.</p>

      <h2>What this Website shows</h2>
      <p>This Website shows chogots that are being actively played, each with only its species, growth stage, level and age in days, alongside community totals such as chogots hatched and foods eaten. It never shows chogot names, IDs or anything else that identifies a player.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li><strong>Saves:</strong> we keep only the latest copy. Each upload replaces the one before.</li>
        <li><strong>Gameplay events and error reports:</strong> 90 days. Daily totals made from them (for example, "foods eaten that day") contain no IDs and are kept indefinitely.</li>
        <li><strong>Reinstalling:</strong> uninstalling Chogots or clearing its app data removes the anonymous ID from your device. Reinstalling creates a new one, and data stored under the old ID is no longer linked to your device.</li>
      </ul>

      <h2>Deleting your data</h2>
      <p>To have your Chogots data deleted, email <a href="mailto:games@squalr.us">games@squalr.us</a> with the subject "Delete my Chogots data". Since there's no account, we'll ask for details that help us find your chogot, such as its name and species and roughly when you last played. We'll delete your save, events and error reports, and confirm by email. Anonymous totals already counted on this Website and in daily totals can't be traced back to you, so they stay.</p>

      <h2>Where it's stored</h2>
      <p>Chogots' online data is hosted by Supabase, Inc. in the United States, which processes it on our behalf. Data is encrypted in transit between the game and Supabase.</p>

      <h2>This Website</h2>
      <p>This Website uses Google Analytics to count visits and see which pages are read. Google collects this under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">its own privacy policy</a>.</p>
      <p>To show live chogots and totals, your browser asks Supabase for them directly. Like any web request, that shares your IP address with Supabase, which may log it. Nothing about your visit is stored in the game's data.</p>

      <h2>When you contact us</h2>
      <p>If you contact us directly (for example, by email), we receive whatever information you choose to include in that message, such as your email address and its contents. We use this only to respond to you.</p>

      <h2>Third-party services</h2>
      <p>Apart from Supabase, Chogots doesn't integrate any advertising, analytics or in-app purchase services. If that changes, we'll update this policy first, and the Google Play listing will disclose the change as Google Play requires. Google Play itself may collect data under its own privacy policy, independent of anything described here.</p>

      <h2>Children's privacy</h2>
      <p>We don't knowingly collect personal information from anyone, including children. Chogots' data is tied only to a random anonymous ID, not to a name, email address or other contact details. If you believe a child has sent us personal information, for example in an email, contact us and we'll delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as Chogots evolves. We'll post changes on this page with an updated revision date, before any change in what the Game collects takes effect.</p>

      <h2>Contact</h2>
      <p>Send questions about this policy, or data deletion requests, to <a href="mailto:games@squalr.us">games@squalr.us</a>.</p>
    </article>
  );
}
