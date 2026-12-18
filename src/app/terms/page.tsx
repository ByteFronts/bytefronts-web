import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = { title: `Terms · ${siteConfig.name}` };

export default function Terms() {
  return (
    <LegalPage title="Terms" updated="December 2026">
      <p>
        These terms apply when you use {siteConfig.name}&apos;s website and MineFriend, our service that matches Minecraft
        players with friends and servers and lists community servers. By creating a profile, applying to list a server
        or otherwise using the service, you agree to these terms and to our{" "}
        <Link className="text-brand underline" href="/privacy">Privacy Policy</Link>. If you do not agree, please do not
        use the service.
      </p>

      <section>
        <h2>Who can use it</h2>
        <ul>
          <li>You must be at least 13 years old, and old enough in your country to agree to these terms and to our processing of your data.</li>
          <li>If you are under 18, make sure a parent or guardian is happy for you to use Discord and our service.</li>
          <li>Applying to list a server is for adults who run the server, or who have permission from whoever does.</li>
        </ul>
      </section>

      <section>
        <h2>Your account</h2>
        <ul>
          <li>You log in with Discord. You are responsible for what happens under your login.</li>
          <li>Give honest information and keep your profile up to date. Do not pretend to be someone else.</li>
          <li>You can edit your profile, and delete your account and its data at any time from your profile settings.</li>
        </ul>
      </section>

      <section>
        <h2>Rules for everyone</h2>
        <p className="mb-2">You must not:</p>
        <ul>
          <li>harass, threaten, bully or discriminate against anyone, or post hateful, sexual or illegal content;</li>
          <li>contact or pursue anyone who has not agreed to it, or ask minors for personal information or private contact;</li>
          <li>cheat, scam, impersonate others, or spread malware or misleading links;</li>
          <li>spam, scrape, or try to break, overload or gain unauthorised access to the service;</li>
          <li>use the service to break any law, or Discord&apos;s Terms of Service or Community Guidelines, or the rules of our Discord server.</li>
        </ul>
      </section>

      <section>
        <h2>Your content</h2>
        <p>
          You keep ownership of what you submit, such as your profile, bio and server details. You give us permission to
          store, show and use it to run the service, including showing it to other members and visitors as your settings
          and the Privacy Policy describe, and posting listed server details in our Discord server. You promise you have
          the right to share it and that it does not break anyone else&apos;s rights. You are responsible for it.
        </p>
      </section>

      <section>
        <h2>Matching</h2>
        <p>
          Matches are suggestions, not guarantees. We cannot promise you will find a match, and we do not check who
          people really are. Be careful: do not share your real name, address, school, passwords or other private
          details with people you meet, and report anyone who makes you uncomfortable.
        </p>
      </section>

      <section>
        <h2>Server listings</h2>
        <ul>
          <li>Listings are reviewed and approved by us. We may refuse, hide, edit or remove any application or listing, and suspend an owner, at our discretion, for example for breaking these terms or for misleading or unsafe servers.</li>
          <li>Owners must describe their server accurately, follow Minecraft&apos;s EULA and commercial usage guidelines, and keep the server safe for the players it invites, including children.</li>
          <li>A listing is not an endorsement. We do not run, control or take responsibility for any listed server or what happens on it.</li>
        </ul>
      </section>

      <section>
        <h2>Other people and other services</h2>
        <p>
          The service links to and depends on third parties such as Discord, Minecraft servers and other members. We do
          not control them and are not responsible for what they do, or for any loss, dispute or harm between you and
          another player or server.
        </p>
      </section>

      <section>
        <h2>Ending your use</h2>
        <p>
          You can stop using the service and delete your account at any time. We may suspend or remove accounts,
          profiles and listings that break these terms or put others at risk, with or without notice. We may also change
          or stop parts of the service.
        </p>
      </section>

      <section>
        <h2>No warranty</h2>
        <p>
          The service is provided &quot;as is&quot; and &quot;as available&quot;, without promises that it will be
          uninterrupted, error-free, secure, or that matches or listings will be accurate or suitable for you. Nothing in
          these terms limits rights you have by law that cannot be excluded.
        </p>
      </section>

      <section>
        <h2>Limit of liability</h2>
        <p>
          To the extent the law allows, {siteConfig.name} and the people who run it are not liable for indirect or
          consequential loss, lost data or profits, or for what other members, servers or third parties do. Our total
          liability to you for anything connected to the service is limited to the greater of the amount you paid us (we
          do not currently charge) or 50 US dollars. Nothing here limits liability that cannot be limited by law, such
          as for fraud or death or personal injury caused by negligence.
        </p>
      </section>

      <section>
        <h2>Not affiliated</h2>
        <p>
          {siteConfig.name} is not affiliated with Mojang, Microsoft or Discord. Minecraft is a trademark of Mojang AB.
          Discord is a trademark of Discord Inc.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We may update these terms. The date at the top shows the latest version, and we will tell members about
          important changes through our Discord server. Continuing to use the service after a change means you accept it.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions, or want to report something? Email{" "}
          <a className="text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or find us on{" "}
          <a className="text-brand underline" href={siteConfig.discordInvite}>our Discord</a>.
        </p>
      </section>
    </LegalPage>
  );
}
