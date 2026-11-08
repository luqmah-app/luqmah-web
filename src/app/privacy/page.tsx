import type { Metadata } from "next";
import { Lattice } from "@/components/site/Lattice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy | Luqmah" };

const H2 = "mt-10 font-display text-2xl leading-tight text-ink sm:text-3xl";
const H3 = "mt-6 font-sans text-base font-bold";
const LIST = "mt-3 list-disc space-y-2 pl-6";

function EmailUs({ lead }: { lead: string }) {
  if (!CONTACT_EMAIL) return <>{lead}, contact us. Contact details will be added before launch.</>;
  return (
    <>
      {lead}, email us at{" "}
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="font-bold text-teal underline underline-offset-4"
      >
        {CONTACT_EMAIL}
      </a>
      .
    </>
  );
}

export default function Privacy() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Lattice />
      <SiteHeader />
      <main className="mx-auto w-full max-w-[65ch] flex-1 px-4 pt-10 pb-16 sm:px-6 lg:pt-14">
        <article className="bg-panel px-5 py-8 text-lg leading-relaxed text-ink outline-1 outline-offset-4 outline-gold sm:px-10 sm:py-10">
          <h1 className="font-display text-[40px] leading-[1.05] text-ink sm:text-[56px]">
            Privacy policy
          </h1>
          <p className="mt-3 font-sans text-sm opacity-75">Last updated: November 8, 2026</p>
          <p className="mt-5">
            Luqmah (&ldquo;we&rdquo;) is an app that checks whether packaged foods are halal. This
            policy explains what we collect when you use the Luqmah app and website, why, and what
            you can do about it.
          </p>

          <h2 className={H2}>What we collect</h2>
          <h3 className={H3}>If you use the app without an account</h3>
          <ul className={LIST}>
            <li>
              A random device ID made by the app. We use it only to apply the free limit of 10
              product lookups per day. It is kept in server memory, not in our database, and is
              cleared every night and whenever the server restarts.
            </li>
            <li>
              Your IP address, used only to limit requests to 30 per minute. It is also kept only in
              server memory, and cleared every night and whenever the server restarts. Our hosting
              providers may also record IP addresses in their own standard logs.
            </li>
            <li>
              The barcodes you look up. Product information is saved so the next person gets an
              answer faster, but guest lookups are not linked to you.
            </li>
          </ul>
          <h3 className={H3}>If you create an account</h3>
          <ul className={LIST}>
            <li>
              Your email address and login details. Accounts and passwords are handled by our sign-in
              provider, Supabase. We never see your password.
            </li>
            <li>Your lookup history: which products you looked up and when.</li>
            <li>
              Products you ask to follow. When a product&apos;s verdict changes, we notify you, then
              remove you from that product&apos;s list.
            </li>
            <li>If you allow notifications: a device ID from Firebase for push notifications.</li>
          </ul>
          <p className="mt-4">
            We do not collect your name, location, contacts, photos, or payment details. We do not
            show ads.
          </p>

          <h2 className={H2}>How we use it</h2>
          <ul className={LIST}>
            <li>To give you verdicts and show your history.</li>
            <li>
              To tell you when a product you follow gets a new verdict, by email and push
              notification.
            </li>
            <li>To prevent abuse of the free limits.</li>
          </ul>
          <p className="mt-4">We do not sell your data and do not use it for advertising.</p>

          <h2 className={H2}>Who we share it with</h2>
          <p className="mt-3">We use these services to run Luqmah. Each only gets what it needs:</p>
          <ul className={LIST}>
            <li>
              <strong>Supabase:</strong> account sign-in and our database.
            </li>
            <li>
              <strong>Render:</strong> hosts our server.
            </li>
            <li>
              <strong>Cloudflare:</strong> network protection and delivery.
            </li>
            <li>
              <strong>Resend:</strong> sends emails, such as verdict updates.
            </li>
            <li>
              <strong>Firebase (Google):</strong> sends push notifications.
            </li>
            <li>
              <strong>Open Food Facts:</strong> we look up product details by barcode. Only the
              barcode is sent.
            </li>
          </ul>
          <p className="mt-4">
            To check unclear ingredients, we email food manufacturers about their products. These
            emails never include any information about you.
          </p>

          <h2 className={H2}>How long we keep it</h2>
          <ul className={LIST}>
            <li>
              Device IDs and IP addresses: only in memory, cleared every night and whenever the
              server restarts.
            </li>
            <li>Push notification ID: until you log out, uninstall the app, or delete your account.</li>
            <li>Account data and lookup history: until you delete your account.</li>
            <li>Product follows: until the verdict changes or you delete your account.</li>
          </ul>

          <h2 className={H2}>Your choices</h2>
          <ul className={LIST}>
            <li>You can use Luqmah without an account.</li>
            <li>You can turn off notifications in your phone settings.</li>
            <li>
              <EmailUs lead="To delete your account and its data" />
            </li>
          </ul>

          <h2 className={H2}>Children</h2>
          <p className="mt-3">
            Luqmah is not directed at children under 13, and we do not knowingly collect their data.
          </p>

          <h2 className={H2}>Changes</h2>
          <p className="mt-3">
            If we change this policy, we will update the date above and, for important changes, tell
            you in the app.
          </p>

          <h2 className={H2}>Contact</h2>
          <p className="mt-3">
            <EmailUs lead="For questions about this policy" />
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
