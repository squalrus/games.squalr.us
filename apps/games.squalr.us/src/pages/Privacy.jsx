import DocPage from '../components/DocPage.jsx';
import { useSeo } from '../lib/seo.js';

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy — Squalrus Games',
    description: "Squalrus Games' privacy policy, covering our games and this website, with links to the policies for Spored, Chogots and Num Decode.",
    path: '/privacy',
  });

  return (
    <DocPage crumb="Legal" title="Privacy Policy" meta="Last updated: December 30, 2026">

      <p>SQUALRUS GAMES LLC ("we", "us") publishes games including Spored, Chogots, Infinity Space and Num Decode (each, a "Game"). Games that collect data have their own privacy policy, linked below, which explains what they collect, why, how long it's kept, and how to have it deleted. This policy covers everything else, including this website.</p>

      <h2>Our Games</h2>
      <p>None of our Games have ads.</p>
      <ul>
        <li><strong>Spored</strong> has accounts, and uses your location when you check in. <a href="https://tryspored.com/privacy">Spored's privacy policy</a> applies when you use it.</li>
        <li><strong>Chogots</strong> has no accounts, and has online features you can turn off. <a href="https://chogots.com/privacy">Chogots' privacy policy</a> applies when you play it.</li>
        <li><strong>Num Decode</strong> has no accounts, and keeps your scores in your browser unless you share them or play with friends. <a href="https://numdeco.de/privacy">Num Decode's privacy policy</a> applies when you play it.</li>
        <li><strong>Infinity Space</strong> collects nothing. It doesn't send anything to us or any third party, and saves your progress and statistics on your device only.</li>
      </ul>

      <h2>When you contact us</h2>
      <p>If you contact us directly (for example, by email), we receive whatever information you choose to include in that message, such as your email address and its contents. We use this only to respond to you.</p>

      <h2>Our website</h2>
      <p>This website uses Google Analytics to count visits and see which pages are read. Google collects this under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">its own privacy policy</a>.</p>

      <h2>Third-party services</h2>
      <p>The service providers Spored, Chogots and Num Decode use are listed in their own policies. Infinity Space doesn't integrate any advertising, analytics or in-app purchase services. If that changes, we'll update this policy first, and the relevant store listing will disclose the change as that platform requires.</p>
      <p>Distribution platforms themselves (e.g. Google Play, Steam) may collect data under their own privacy policies, independent of anything described here.</p>

      <h2>Children's privacy</h2>
      <p>We don't knowingly collect personal information from children under 13. Spored's and Chogots' own policies explain how each handles children's privacy. If you believe a child has sent us personal information, for example in an email, contact us and we'll delete it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as our Games evolve. We'll post changes on this page with an updated revision date, before any change in what a Game collects takes effect.</p>

      <h2>Contact</h2>
      <p>Send questions about this policy, or data deletion requests, to <a href="mailto:games@squalr.us">games@squalr.us</a>. To delete Spored or Chogots data yourself, follow the steps in that game's policy.</p>
    </DocPage>
  );
}
