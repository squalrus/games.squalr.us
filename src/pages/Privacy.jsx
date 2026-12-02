import DocPage from '../components/DocPage.jsx';
import { useSeo } from '../lib/seo.js';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy — Squalrus Games',
    description: "Squalrus Games' privacy policy, covering all our games: what each one collects, why, how long we keep it, and how to have it deleted.",
    path: '/privacy',
  });

  return (
    <DocPage crumb="Legal" title="Privacy Policy" meta="Last updated: December 1, 2026">

      <p>SQUALRUS GAMES LLC ("we", "us") publishes games including Chogots and Infinity Space (each, a "Game"). This policy explains what data each Game collects, why, how long we keep it, and how to have it deleted.</p>

      <h2>The short version</h2>
      <ul>
        <li><strong>No accounts, no ads, no in-app purchases</strong> in any of our Games. None of them ask for your name, email, contacts, location or advertising ID.</li>
        <li><strong>Infinity Space</strong> collects nothing. Your progress stays on your device.</li>
        <li><strong>Chogots</strong> uploads your save, gameplay events, error reports and basic device info under a random anonymous ID, so we can see how the game is played, fix problems, and show anonymous chogots and community totals on chogots.com. This is always on.</li>
      </ul>

      <h2>Infinity Space</h2>
      <p>Infinity Space doesn't collect personal information or send anything to us or any third party. It saves your progress and statistics on your device only.</p>

      <h2>Chogots</h2>

      <h3>No account, no personal information</h3>
      <p>Chogots has no account or login. The first time it goes online, each install gets a random anonymous ID from our backend provider (Supabase anonymous sign-in). Everything Chogots uploads is stored under that ID. We don't collect your name, email address, contacts, location or advertising ID.</p>

      <h3>What Chogots uploads</h3>
      <ul>
        <li><strong>Your save file:</strong> your chogot's name (the one you chose), its needs, stats, inventory, room and history.</li>
        <li><strong>Gameplay events:</strong> when sessions start and end and how long they last, care actions (feeding, petting, cleaning and so on), shop purchases made with in-game coins, level-ups, minigame results, and similar.</li>
        <li><strong>Error reports:</strong> error messages and stack traces when something goes wrong in the game.</li>
        <li><strong>Basic device info:</strong> device model, operating system version, app version and platform.</li>
      </ul>
      <p>The save is uploaded at most once every 15 minutes, and only if it's changed. Events are sent in small batches while you play.</p>
      <p>When the game connects, our backend provider's servers see your device's IP address, as with any internet connection, and may record it in their own service logs for security and abuse prevention. We don't store it in the game's data.</p>

      <h3>Why</h3>
      <ul>
        <li><strong>Analytics:</strong> to understand how Chogots is played and to find and fix problems.</li>
        <li><strong>chogots.com:</strong> to show active chogots and community totals, anonymously (see below).</li>
        <li><strong>Future features:</strong> such as playing with friends. We'll update this policy before any feature shares your data with other players.</li>
      </ul>
      <p>We don't sell this data, use it for advertising, or share it with anyone except the service provider that hosts it.</p>

      <h3>Analytics is always on</h3>
      <p>Chogots doesn't have a setting to turn analytics off. Playing Chogots means the data above is collected (if your device is offline, it's sent the next time it's online). You can have it deleted at any time, as described below.</p>

      <h3>What chogots.com shows</h3>
      <p>chogots.com shows chogots that are being actively played, each with only its species, growth stage, level and age in days, alongside community totals such as chogots hatched and foods eaten. It never shows chogot names, IDs or anything else that identifies a player.</p>

      <h3>How long we keep it</h3>
      <ul>
        <li><strong>Saves:</strong> we keep only the latest copy. Each upload replaces the one before.</li>
        <li><strong>Gameplay events and error reports:</strong> 90 days. Daily totals made from them (for example, "foods eaten that day") contain no IDs and are kept indefinitely.</li>
        <li><strong>Reinstalling:</strong> uninstalling Chogots or clearing its app data removes the anonymous ID from your device. Reinstalling creates a new one, and data stored under the old ID is no longer linked to your device.</li>
      </ul>

      <h3>Deleting your data</h3>
      <p>To have your Chogots data deleted, email <a href="mailto:games@squalr.us">games@squalr.us</a> with the subject "Delete my Chogots data". Since there's no account, we'll ask for details that help us find your chogot, such as its name and species and roughly when you last played. We'll delete your save, events and error reports, and confirm by email. Anonymous totals already counted on chogots.com and in daily totals can't be traced back to you, so they stay.</p>

      <h3>Where it's stored</h3>
      <p>Chogots' online data is hosted by Supabase, Inc. in the United States, which processes it on our behalf. Data is encrypted in transit between the game and Supabase.</p>

      <h2>When you contact us</h2>
      <p>If you contact us directly (for example, by email), we receive whatever information you choose to include in that message, such as your email address and its contents. We use this only to respond to you.</p>

      <h2>Our website</h2>
      <p>This website uses Google Analytics to count visits and see which pages are read. Google collects this under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">its own privacy policy</a>.</p>

      <h2>Third-party services</h2>
      <p>Apart from Supabase for Chogots, our Games don't integrate any advertising, analytics or in-app purchase services. If that changes for a Game, we'll update this policy first, and the relevant store listing (Google Play, Microsoft Store, Steam, or Nintendo eShop) will disclose the change as that platform requires.</p>
      <p>Distribution platforms themselves (e.g. Google Play, Steam) may collect data under their own privacy policies, independent of anything described here.</p>

      <h2>Children's privacy</h2>
      <p>We don't knowingly collect personal information from anyone, including children. Chogots' data is tied only to a random anonymous ID, not to a name, email address or other contact details. If you believe a child has sent us personal information, for example in an email, contact us and we'll delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as our Games evolve. We'll post changes on this page with an updated revision date, before any change in what a Game collects takes effect.</p>

      <h2>Contact</h2>
      <p>Send questions about this policy, or data deletion requests, to <a href="mailto:games@squalr.us">games@squalr.us</a>.</p>
    </DocPage>
  );
}
