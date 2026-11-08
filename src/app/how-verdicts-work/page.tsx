import type { Metadata } from "next";
import { VerdictTag } from "@/components/VerdictTag";
import { Lattice } from "@/components/site/Lattice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const metadata: Metadata = { title: "How verdicts work | Luqmah" };

const H2 = "mt-10 font-display text-2xl leading-tight text-ink sm:text-3xl";
const H3 = "flex flex-wrap items-center gap-3 font-sans text-base font-bold";

export default function HowVerdictsWork() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Lattice />
      <SiteHeader />
      <main className="mx-auto w-full max-w-[65ch] flex-1 px-4 pt-10 pb-16 sm:px-6 lg:pt-14">
        <article className="bg-panel px-5 py-8 text-lg leading-relaxed text-ink outline-1 outline-offset-4 outline-gold sm:px-10 sm:py-10">
          <h1 className="font-display text-[40px] leading-[1.05] text-ink sm:text-[56px]">
            How verdicts work
          </h1>
          <p className="mt-5">
            Every ingredient on a product is checked against a list reviewed by Islamic scholars. The
            list decides the verdict, not AI. When a source can&apos;t be confirmed, Luqmah says so
            and tries to ask the manufacturer.
          </p>

          <h2 className={H2}>The scholar-reviewed list</h2>
          <p className="mt-3">
            The list names ingredients that are haram or doubtful, with the reason for each. Anything
            not on the list is treated as halal. This follows the scholarly principle that things are
            permissible unless there is a reason they are not.
          </p>

          <h2 className={H2}>Three verdicts</h2>
          <div className="mt-5 space-y-6">
            <section>
              <h3 className={H3}>
                <VerdictTag status="HALAL" size="lg" />
                No concerns found
              </h3>
              <p className="mt-2">No ingredient on the product raised a concern on the list.</p>
            </section>
            <section>
              <h3 className={H3}>
                <VerdictTag status="DOUBTFUL" size="lg" />
                Source unknown
              </h3>
              <p className="mt-2">
                At least one ingredient can come from a halal or a non-halal source, and its source
                can&apos;t be confirmed. Gelatin is a common example: it can come from fish, beef or
                pork. DOUBTFUL is never a guess either way. It means the source is not known yet.
              </p>
            </section>
            <section>
              <h3 className={H3}>
                <VerdictTag status="HARAM" size="lg" />
                Not permissible
              </h3>
              <p className="mt-2">
                At least one ingredient is not permissible, such as one that comes from pork.
              </p>
            </section>
          </div>

          <h2 className={H2}>The strictest ingredient decides</h2>
          <p className="mt-3">
            If any ingredient is HARAM, the product is HARAM. Otherwise, if any ingredient is
            DOUBTFUL, the product is DOUBTFUL. Only when neither applies is the product HALAL.
          </p>
          <p className="mt-3">If a product has no ingredient list, Luqmah can&apos;t give a verdict.</p>

          <h2 className={H2}>Notes on some verdicts</h2>
          <p className="mt-3">
            Some verdicts carry a note. Luqmah doesn&apos;t ask you to pick a school of thought.
            Where there is room for caution, it shows a note instead. For example, shellfish is HALAL
            under the general ruling, with a note that the Hanafi position differs, so Hanafi
            followers should take extra care.
          </p>

          <h2 className={H2}>When a product is DOUBTFUL, we try to ask the manufacturer</h2>
          <p className="mt-3">
            Where we can find a contact for the manufacturer, we email them and ask about the source
            of each doubtful ingredient, and whether the product is halal certified. Each product is asked about on its own, because
            sources can differ between products from the same company.
          </p>
          <p className="mt-3">
            When the manufacturer replies, AI reads the reply and suggests a verdict. It only
            suggests. A person approves every change. Until then, the verdict stays as it is.
          </p>

          <h2 className={H2}>Verdicts are re-checked</h2>
          <p className="mt-3">
            Verdicts are checked again over time against the latest list, and manufacturers may be
            asked again. While a check is
            in progress, the product keeps its last verdict and shows a &ldquo;re-checking&rdquo;
            label.
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
