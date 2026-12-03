import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo.js';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy — Chogots',
    description: 'What Chogots and chogots.com collect, why, how long we keep it, and how to turn it off or have it deleted.',
    path: '/privacy',
  });

  return (
    <article className="doc">
      <div className="crumb"><Link to="/">Chogots</Link> ▸ Legal</div>
      <h1>Privacy Policy</h1>
      <p className="doc-meta">Last updated: December 3, 2026 (inactive players, email deletion)</p>

      <p>SQUALRUS GAMES LLC ("we", "us") makes Chogots (the "Game") and runs chogots.com (this "Website"). This policy explains what the Game and this Website collect, why, how long we keep it, and how to turn it off or have it deleted. For our other games, see the <a href="https://games.squalr.us/privacy">Squalrus Games privacy policy</a>.</p>

      <h2>The short version</h2>
      <ul>
        <li><strong>No account, no ads, no in-app purchases.</strong> Chogots doesn't ask for your name, email, contacts, location or advertising ID.</li>
        <li><strong>Online is on by default, and you can turn it off.</strong> While Settings → Online is on, Chogots uploads your save, gameplay events, error reports and basic device info under a random anonymous ID, and friend features work. Turning Online off stops all of that and deletes your online data from our server.</li>
        <li><strong>Friends are optional.</strong> Friends you accept can see your chogot, visit its room, and send you pre-written messages and gifts.</li>
        <li><strong>The leaderboard is opt-in.</strong> Only if you turn on Settings → Leaderboard are your chogot's name and stats shown publicly on this Website, on the leaderboard and over your chogot in the live yard.</li>
        <li><strong>This Website</strong> shows active chogots and community totals anonymously (apart from leaderboard players' names), and uses Google Analytics.</li>
      </ul>

      <h2>No account, no personal information</h2>
      <p>Chogots has no account or login. The first time it goes online, each install gets a random anonymous ID from our backend provider (Supabase anonymous sign-in). Everything Chogots uploads is stored under that ID. We don't collect your name, email address, contacts, location or advertising ID. Chogots has no ads and no in-app purchases.</p>

      <h2>The Online switch</h2>
      <p>Chogots has one switch for everything it sends: <strong>Settings → Online</strong>. It's on by default.</p>
      <ul>
        <li><strong>While it's on,</strong> Chogots uploads the data described below, and friend features work.</li>
        <li><strong>Turning it off</strong> stops anything leaving your device, straight away. It also deletes your online data from our server: your save, gameplay events and error reports, your friends and friend requests, the messages and gifts you've sent and received, your friend code, and your leaderboard entry. If your device is offline, the deletion is retried until it succeeds. Your chogot and its save on your device aren't touched.</li>
        <li><strong>Your share of community totals is kept,</strong> anonymously. Before we delete your data, your contribution to totals such as chogots hatched and foods eaten is added into totals that have no ID, timestamp or device info, so nothing kept can be linked back to you.</li>
        <li><strong>Turning it back on</strong> starts fresh under the same anonymous ID: your save uploads again, and you'd need to re-add friends with a new friend code. The leaderboard stays off until you turn it on again.</li>
      </ul>
      <p>There's no separate analytics setting: analytics is covered by the Online switch.</p>

      <h2>What Chogots uploads while Online is on</h2>
      <ul>
        <li><strong>Your save file:</strong> your chogot's name (the one you chose), its needs, stats, inventory, room and history.</li>
        <li><strong>Gameplay events:</strong> when sessions start and end and how long they last, care actions (feeding, petting, cleaning and so on), shop purchases made with in-game coins, level-ups, minigame results, friend actions (such as sending a request, message or gift, or visiting a room), and similar.</li>
        <li><strong>Error reports:</strong> error messages and stack traces when something goes wrong in the game.</li>
        <li><strong>Basic device info:</strong> device model, operating system version, app version and platform.</li>
      </ul>
      <p>The save is uploaded at most once every 15 minutes, and only if it's changed. Events are sent in small batches while you play.</p>
      <p>When the game connects, our backend provider's servers see your device's IP address, as with any internet connection, and may record it in their own service logs for security and abuse prevention. We don't store it in the game's data.</p>

      <h2>Why</h2>
      <ul>
        <li><strong>Analytics:</strong> to understand how Chogots is played and to find and fix problems.</li>
        <li><strong>Friends:</strong> to show your chogot to the friends you've accepted, and to deliver messages and gifts between you.</li>
        <li><strong>This Website:</strong> to show active chogots and community totals anonymously, and, only if you opt in, your chogot on the leaderboard (see below).</li>
      </ul>
      <p>We don't sell this data, use it for advertising, or share it with anyone except the service provider that hosts it, and, as described below, the friends you accept and (if you opt in) visitors to the leaderboard.</p>

      <h2>Friends</h2>
      <p>Friends are optional and work only while Online is on.</p>
      <ul>
        <li><strong>Adding friends:</strong> each player can get an 8-character friend code to share. Typing someone's code sends them a request, which they must accept.</li>
        <li><strong>What friends see:</strong> your chogot's name, species, growth stage and level, and how many days since you last played.</li>
        <li><strong>Visits:</strong> a friend can view your chogot's room, read-only: its wall and floor patterns, the furniture you've placed, and your chogot. It's built from your latest uploaded save, and you aren't told about a visit.</li>
        <li><strong>Messages:</strong> only pre-written lines picked from a fixed list. There's no free text, so apart from your chogot's name, no words written by players are exchanged.</li>
        <li><strong>Gifts:</strong> a food, a toy, coins or a blue coin, sent from your own items.</li>
        <li><strong>Removing and blocking:</strong> you can remove or block a friend at any time. Blocking also deletes the messages and unopened gifts between you. We keep a record of who you've blocked, so they can't send you requests again, until you turn Online off.</li>
      </ul>
      <p>Friends never see your anonymous ID, your save file, your stats beyond those listed above, or anything about your device.</p>

      <h2>The leaderboard (opt-in)</h2>
      <p>The leaderboard on this Website is <strong>off by default</strong>. You can turn it on in <strong>Settings → Leaderboard</strong>, which needs Online on. The game asks you to confirm first.</p>
      <ul>
        <li><strong>What's shown, publicly, to anyone:</strong> your chogot's name, species, growth stage, level, age and care score, and your coins collected, minigames played and challenges completed, and your Gem Match and Gem Breaker results (best Endless round or wall, wins, and gems matched or bricks broken), all across the chogots you've raised.</li>
        <li><strong>Your name in the yard:</strong> while you're on the leaderboard, your chogot's name also shows as a bubble over it when it appears among the active chogots on the home page.</li>
        <li><strong>What's never shown:</strong> your anonymous ID, your friend code, or anything about your device.</li>
        <li><strong>Turning it off,</strong> or turning Online off, removes you from the leaderboard, and your name from the yard, the next time the page loads.</li>
        <li><strong>Moderation:</strong> we may hide an entry, for example one with an inappropriate name.</li>
      </ul>

      <h2>What this Website shows</h2>
      <ul>
        <li><strong>Active chogots, anonymously:</strong> chogots that are being actively played, each with only its species, growth stage, level and age in days. No IDs or anything else that identifies a player, and no names, except the chogot's name for players who've turned on the leaderboard.</li>
        <li><strong>Community totals,</strong> such as chogots hatched and foods eaten, added up across all players.</li>
        <li><strong>The leaderboard:</strong> only players who've turned it on, as described above.</li>
      </ul>

      <h2>How long we keep it</h2>
      <ul>
        <li><strong>Saves:</strong> we keep only the latest copy. Each upload replaces the one before.</li>
        <li><strong>Gameplay events and error reports:</strong> 90 days. Daily totals made from them (for example, "foods eaten that day") contain no IDs and are kept indefinitely.</li>
        <li><strong>Messages:</strong> 30 days.</li>
        <li><strong>Gifts:</strong> 30 days from when they're sent, opened or not.</li>
        <li><strong>Friend requests:</strong> a request nobody answers, or one that's declined, is deleted after 14 days.</li>
        <li><strong>Everything:</strong> until you turn Online off, which deletes it, as described above.</li>
        <li><strong>If you stop playing:</strong> when Chogots hasn't connected for 180 days, everything stored under your anonymous ID is deleted, including the ID itself. Your share of community totals is kept, anonymously. If you come back later, your chogot on your device carries on under a new ID, and you'd need to re-add friends.</li>
        <li><strong>Reinstalling:</strong> uninstalling Chogots or clearing its app data removes the anonymous ID from your device. Reinstalling creates a new one, and data stored under the old ID is deleted after 180 days, as above.</li>
      </ul>

      <h2>Deleting your data</h2>
      <ul>
        <li><strong>In the app:</strong> turn Settings → Online off. That deletes your online data, as described above.</li>
        <li><strong>By email:</strong> if you can't use the app (for example, you've uninstalled it), email <a href="mailto:games@squalr.us">games@squalr.us</a> with the subject "Delete my Chogots data" and the short ID shown when you turn Online off ("your id"). We need that ID to find your data: nothing else we store can be tied to you. Without it, your data is still deleted automatically 180 days after the game last connected. We'll delete your data and confirm by email.</li>
      </ul>
      <p>Either way, your anonymous share of community totals stays, since it can't be traced back to you.</p>

      <h2>Where it's stored</h2>
      <p>Chogots' online data is hosted by Supabase, Inc. in the United States, which processes it on our behalf. Data is encrypted in transit between the game and Supabase, and between this Website and Supabase.</p>

      <h2>This Website</h2>
      <p>This Website uses Google Analytics to count visits and see which pages are read. Google collects this under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">its own privacy policy</a>.</p>
      <p>To show live chogots, totals and the leaderboard, your browser asks Supabase for them directly. Like any web request, that shares your IP address with Supabase, which may log it. Nothing about your visit is stored in the game's data.</p>

      <h2>When you contact us</h2>
      <p>If you contact us directly (for example, by email), we receive whatever information you choose to include in that message, such as your email address and its contents. We use this only to respond to you.</p>

      <h2>Third-party services</h2>
      <p>Apart from Supabase, Chogots doesn't integrate any advertising, analytics or in-app purchase services. If that changes, we'll update this policy first, and the Google Play listing will disclose the change as Google Play requires. Google Play itself may collect data under its own privacy policy, independent of anything described here.</p>

      <h2>Children's privacy</h2>
      <p>Chogots is rated for ages 13 and over. We don't knowingly collect personal information from children, and the data Chogots collects isn't personal: it's tied only to a random anonymous ID, not to a name, email address or other contact details. Players under 13 shouldn't use the online features: keep Settings → Online off. If you believe a child has sent us personal information, for example in an email, contact us and we'll delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as Chogots evolves. We'll post changes on this page with an updated revision date, before any change in what the Game collects takes effect.</p>

      <h2>Contact</h2>
      <p>Send questions about this policy, or data deletion requests, to <a href="mailto:games@squalr.us">games@squalr.us</a>.</p>
    </article>
  );
}
