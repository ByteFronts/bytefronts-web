import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = { title: `Privacy · ${siteConfig.name}` };

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="December 2026">
      <p>
        {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) runs MineFriend, a service that matches Minecraft players with friends and
        servers, and a directory of community Minecraft servers. This page explains what personal data we collect, why,
        who we share it with, and what control you have. We are the controller of this data. You can reach us at{" "}
        <a className="text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <section>
        <h2>Who can use the service</h2>
        <p>
          You must be at least 13 years old to create a MineFriend profile, and you confirm this when you sign up. If you
          live somewhere that sets a higher age for consent to data processing, you must meet that age. Server owner
          applications are for adults who are allowed to run and list their server. If you believe a child under 13 has
          given us data, email us and we will delete it.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <p className="mb-2 font-medium text-fg">When you log in with Discord</p>
        <ul>
          <li>
            Your Discord ID, Discord username or display name, and avatar link. We ask Discord only for the &quot;identify&quot;
            permission. We do not receive your Discord password, your email address from Discord, or your messages.
          </li>
        </ul>
        <p className="mb-2 mt-5 font-medium text-fg">When you create or edit a MineFriend profile</p>
        <ul>
          <li>
            The details you enter: display name, Minecraft username, edition (Java, Bedrock or both), play styles, when you
            play, vibe, what you are looking for, a short bio (up to 200 characters), banner colour and avatar choice.
          </li>
          <li>Your privacy switches: whether you appear in matching, whether your Discord name is shown, and whether you want server recommendations.</li>
          <li>The date you agreed to share your profile, and when it was last updated.</li>
        </ul>
        <p className="mb-2 mt-5 font-medium text-fg">When you apply to list a server</p>
        <ul>
          <li>
            Your server name, address, edition, description, play styles, player and community size, how long it has run,
            Discord invite link and your reasons for applying.
          </li>
          <li>
            A contact email address. We use it only to tell you when your application is approved or rejected, or your
            account or server is suspended or removed. Only our staff can see it and we never show it publicly.
          </li>
        </ul>
        <p className="mb-2 mt-5 font-medium text-fg">When you use the contact form</p>
        <ul>
          <li>
            Your name, email address, topic, subject and message. We use them only to reply to you. We also send you an
            automatic confirmation email. To limit spam, we briefly look at your IP address to count how many messages you
            send in an hour. We do not store it in our database.
          </li>
        </ul>
        <p className="mb-2 mt-5 font-medium text-fg">Records we keep about server listings</p>
        <ul>
          <li>
            When a server is created, edited, hidden or deleted, or an owner is suspended or reinstated, we keep a staff
            audit record of what changed, who did it and when, so we can handle abuse and disputes.
          </li>
        </ul>
        <p className="mb-2 mt-5 font-medium text-fg">Technical data</p>
        <ul>
          <li>
            Like any website, our hosting provider and infrastructure process technical data such as your IP address,
            browser type and the pages you request, in server logs used to run and secure the site. We do not run
            analytics or advertising trackers.
          </li>
        </ul>
        <p className="mt-5">
          Earlier versions of MineFriend also asked for a time zone, language and age range. We no longer ask for these,
          but older profiles may still hold them until they are deleted.
        </p>
      </section>

      <section>
        <h2>How and why we use it</h2>
        <ul>
          <li>To run your account and keep you logged in (needed to provide the service).</li>
          <li>To match you with other players and servers, and to connect you with them through our Discord server (your consent, which you give when you sign up and can withdraw by deleting your profile).</li>
          <li>To review server applications, list approved servers and keep the directory safe (our legitimate interest in running a safe community).</li>
          <li>To answer your messages and send you status emails about your application or server.</li>
          <li>To prevent spam, abuse and cheating, and to meet legal obligations.</li>
        </ul>
        <p className="mt-2">We do not sell your data, rent it out, or use it for advertising.</p>
      </section>

      <section>
        <h2>Who can see it</h2>
        <ul>
          <li>
            <strong>Other members and the matching system:</strong> your profile is used for matching and shown to other
            members as your privacy switches allow. If you turn off &quot;show in matching&quot;, you are not matched. If you
            turn off &quot;show Discord name&quot;, your Discord name is not shown.
          </li>
          <li>
            <strong>Our staff:</strong> can see profiles, applications, contact emails and audit records as needed to run
            the service.
          </li>
          <li>
            <strong>The public:</strong> the server directory shows each listed server&apos;s name, address, edition,
            description, play styles and Discord invite. When a server is listed, we also post its details and the
            owner&apos;s Discord username in our Discord server.
          </li>
        </ul>
        <p className="mt-2">
          Anything you put in your bio, display name or server description may be seen by others, so do not include
          information you want to keep private.
        </p>
      </section>

      <section>
        <h2>Services we use</h2>
        <p>We share data with these providers only so they can do their job for us:</p>
        <ul>
          <li><strong>Supabase</strong> stores our database and handles login.</li>
          <li><strong>Discord</strong> provides login, and hosts our community server and announcements.</li>
          <li><strong>Resend</strong> sends our emails, so it receives the email address and message content of those emails.</li>
          <li><strong>Our hosting provider</strong> serves the website and keeps server logs.</li>
          <li>
            <strong>mc-heads.net</strong> loads Minecraft head images, so it receives the Minecraft username shown in an
            avatar and your IP address when your browser loads the image. Discord likewise receives your IP address when
            your browser loads your Discord avatar.
          </li>
          <li><strong>mcsrvstat.us</strong> receives listed server addresses so we can show whether a server is online.</li>
        </ul>
        <p className="mt-2">
          We may also disclose data if the law requires it or to protect people&apos;s safety and our rights. Some of these
          providers are based outside your country, including in the United States, so your data may be transferred
          internationally. Where the law requires it, we rely on safeguards such as standard contractual clauses.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          We use one kind of cookie: a login session cookie that keeps you signed in after you log in with Discord. It
          is strictly necessary for the site to work, so we do not ask for consent. We do not use analytics, advertising
          or tracking cookies. Logging out removes the session.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <ul>
          <li>Your profile: until you delete it or ask us to.</li>
          <li>Server applications and listings: while the application or listing exists, until you or we remove it.</li>
          <li>Contact messages: as long as needed to deal with your request, then deleted.</li>
          <li>Audit records: as long as needed to handle abuse and disputes.</li>
        </ul>
        <p className="mt-2">
          &quot;Delete my account&quot; in your profile settings permanently removes your profile, your login record
          with Supabase (Discord ID, name and avatar link), any server applications and listings you made, and the staff
          records linked to them. Copies in our backups are overwritten as backups expire. We cannot remove a server
          announcement already posted in our Discord server or anything you shared with other people. Staff accounts
          are removed by contacting us.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Depending on where you live (for example the UK and EU under GDPR, or California under the CCPA), you can ask
          to see the data we hold about you, correct it, delete it, receive a copy, restrict or object to how we use it,
          and withdraw consent at any time. You can edit or delete your profile yourself in your profile settings. For
          anything else, email{" "}
          <a className="text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will reply
          within 30 days. We will not treat you differently for using your rights. You also have the right to complain
          to your local data protection authority.
        </p>
      </section>

      <section>
        <h2>Security</h2>
        <p>
          We use access controls on our database, so users can only read and change their own records, and we send data
          over encrypted connections. No system is perfectly secure. If a breach affects your data, we will tell you and
          the authorities where the law requires.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We may update this page. The date at the top shows the latest version, and we will tell members about
          important changes through our Discord server.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions or privacy requests? Email{" "}
          <a className="text-brand underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, use our{" "}
          <a className="text-brand underline" href="/contact">contact form</a> (choose &quot;Privacy / data&quot;), or find us on{" "}
          <a className="text-brand underline" href={siteConfig.discordInvite}>our Discord</a>.
        </p>
      </section>
    </LegalPage>
  );
}
