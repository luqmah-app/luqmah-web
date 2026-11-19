import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use | Luqmah" };

const H2 = "mt-12 font-display text-[length:clamp(1.625rem,1.2rem+0.8vw,2rem)] leading-[1.15] font-extrabold text-ink";
const LIST = "mt-4 list-disc space-y-2 pl-6 marker:text-muted";
const LINK = "font-semibold text-ember underline hover:text-ink";

// Draft written from how Luqmah works today; have it reviewed by someone qualified before the app stores.
export default function Terms() {
  return (
    <div className="flex flex-1 flex-col bg-oat text-ink">
      <SiteHeader />
      <main className="px-6 pt-12 pb-14 md:pt-16 md:pb-20">
        <article className="mx-auto max-w-[1200px]">
          <div className="max-w-[42rem] text-[17px] leading-[1.65] text-body">
            <h1 className="font-display text-[length:clamp(2.125rem,1.2rem+2.4vw,3.25rem)] leading-[1.08] font-extrabold text-ink">
              Terms of use
            </h1>
            <p className="mt-3 text-[15px] text-muted">Last updated: November 19, 2026</p>
            <p className="mt-5">
              These terms apply when you use the Luqmah app or website. By using Luqmah, you agree to them.
            </p>

            <h2 className={H2}>What Luqmah is</h2>
            <p className="mt-4">
              Luqmah is a free service that checks the ingredients of packaged food sold in the US against a
              scholar-reviewed ingredient list, and shows a verdict: Halal, Doubtful or Haram. It is built by
              volunteers.
            </p>

            <h2 className={H2}>Verdicts are guidance</h2>
            <ul className={LIST}>
              <li>
                A verdict is based on the ingredients we have for a product and on our ingredient list. It is
                guidance to help you decide, not a fatwa or a halal certification.
              </li>
              <li>
                Ingredient data mostly comes from Open Food Facts and can be incomplete, out of date, or
                different from the package in your hand. Always check the label, and ask a scholar you trust
                when you are unsure.
              </li>
              <li>
                Where scholars differ, verdicts may come with a note so you can follow your own madhhab. See{" "}
                <Link href="/how-verdicts-work" className={LINK}>
                  How verdicts work
                </Link>
                .
              </li>
              <li>Verdicts can change when we learn more, for example after a manufacturer replies.</li>
            </ul>

            <h2 className={H2}>Your account</h2>
            <ul className={LIST}>
              <li>You can use Luqmah without an account. An account lets you see your history and follow products.</li>
              <li>Keep your login details private. You are responsible for what happens under your account.</li>
              <li>You can delete your account at any time in the app, under Settings, then Delete account.</li>
            </ul>

            <h2 className={H2}>Fair use</h2>
            <ul className={LIST}>
              <li>Don&apos;t try to break, overload or get around the limits of the service.</li>
              <li>Don&apos;t use automated tools to copy verdicts or data in bulk.</li>
              <li>Don&apos;t use Luqmah to break the law or to harm others.</li>
            </ul>
            <p className="mt-4">We may limit or close accounts that break these terms.</p>

            <h2 className={H2}>No warranty</h2>
            <p className="mt-4">
              Luqmah is provided as it is, without any guarantee that it is complete, accurate or always
              available. As far as the law allows, we are not responsible for any loss that comes from relying
              on a verdict or from the service being unavailable.
            </p>

            <h2 className={H2}>Privacy</h2>
            <p className="mt-4">
              Our{" "}
              <Link href="/privacy" className={LINK}>
                privacy policy
              </Link>{" "}
              explains what we collect and why.
            </p>

            <h2 className={H2}>Changes</h2>
            <p className="mt-4">
              We may update these terms. When we do, we will change the date above and, for important changes,
              tell you in the app. We may also change or stop the service.
            </p>

            <h2 className={H2}>Contact</h2>
            <p className="mt-4">
              For questions about these terms, email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
