import type { Metadata } from "next";
import { ArrowRight, Clock, Info, type LucideIcon } from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { NoteCard } from "@/components/ui/NoteCard";
import { VERDICT } from "@/components/ui/verdict";
import { VerdictPill } from "@/components/ui/VerdictPill";
import type { ProductStatus } from "@/lib/types";

export const metadata: Metadata = { title: "How verdicts work | Luqmah" };

const h2 = "font-display text-[length:clamp(1.75rem,1.2rem+1.2vw,2.25rem)] leading-[1.15] font-extrabold";
const h3 = "font-display text-xl leading-[1.25] font-extrabold";
const lead = "max-w-[42rem] text-[17px] leading-[1.6] text-body";
const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 md:gap-5";

const VERDICTS: { status: ProductStatus; text: string }[] = [
  {
    status: "HALAL",
    text: "Nothing on the label matches a haram or doubtful ingredient on our list. Ingredients that aren’t on the list are treated as halal. That’s a deliberate scholarly ruling: things are permissible unless there’s a reason they aren’t.",
  },
  {
    status: "DOUBTFUL",
    text: "At least one ingredient could come from a halal or a haram source, and the label doesn’t say which. Gelatin, enzymes and natural flavors are common examples. We don’t guess either way.",
  },
  { status: "HARAM", text: "At least one ingredient is not permissible, like pork gelatin." },
];

const STEPS = [
  { title: "We find the manufacturer", text: "We look up a contact for the company that makes the product." },
  {
    title: "We email them",
    text: "A standard email asks the exact question our scholars need for each flagged ingredient, like where the gelatin comes from and whether it’s halal-certified.",
  },
  {
    title: "AI helps read the reply",
    text: "When they reply, AI reads it and suggests a verdict. It’s only a suggestion.",
  },
  {
    title: "A person decides",
    text: "A scholar or admin checks the reply, then approves the suggestion, picks a different verdict, or rejects it.",
  },
  { title: "You’re notified", text: "If the verdict changes, everyone following the product gets an email." },
];

// The design draws these markers in Halal green and Haram red. BRAND.md keeps verdict colors for
// verdicts shown with their label, so the markers use brand colors instead.
const AI_LISTS: { title: string; icon: LucideIcon; marker: string; items: string[] }[] = [
  {
    title: "AI does",
    icon: VERDICT.HALAL.icon,
    marker: "bg-persimmon text-ink",
    items: ["Reads manufacturer replies and suggests a verdict for a person to review."],
  },
  {
    title: "AI never",
    icon: VERDICT.HARAM.icon,
    marker: "bg-ink text-oat",
    items: [
      "Decides a verdict when you scan.",
      "Changes a verdict on its own.",
      "Rules on ingredients that aren’t on our list.",
    ],
  },
];

export default function HowVerdictsWork() {
  return (
    <div className="flex flex-1 flex-col bg-oat text-ink">
      <SiteHeader />
      <main>
        <section className="px-6 pt-12 pb-12 md:pt-16 md:pb-14">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
            <p className="text-[13px] font-bold tracking-[0.12em] text-ember uppercase">How verdicts work</p>
            <h1 className="max-w-[48rem] font-display text-[length:clamp(2.125rem,1.2rem+2.4vw,3.25rem)] leading-[1.08] font-extrabold">
              Every verdict has a reason you can check.
            </h1>
            <p className="max-w-[42rem] text-[17px] leading-[1.6] text-body lg:text-lg">
              Luqmah checks each ingredient against a list curated by scholars. When a source can’t be confirmed, we
              say so, ask the manufacturer, and a person makes the final call.
            </p>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
            <h2 className={h2}>The three verdicts</h2>
            <div className={grid}>
              {VERDICTS.map(({ status, text }) => {
                const v = VERDICT[status];
                const Icon = v.icon;
                return (
                  <div
                    key={status}
                    className="flex flex-col overflow-hidden rounded-card-lg border border-line bg-white"
                  >
                    <div className={`flex items-center gap-3 px-5 py-4 ${v.tint}`}>
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${v.solid} ${v.iconColor}`}
                      >
                        <Icon size={22} strokeWidth={2.6} aria-hidden="true" />
                      </span>
                      <h3 className={`font-display text-[22px] font-extrabold ${v.text}`}>{v.label}</h3>
                    </div>
                    <p className="px-5 pt-4 pb-5 text-base leading-[1.6] text-body">{text}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex items-start gap-3 rounded-card bg-oat px-5 py-4">
              <Info size={22} className="shrink-0" aria-hidden="true" />
              <p className="text-base leading-[1.55] text-body">
                When a product has more than one flagged ingredient, the strictest one decides. Any haram ingredient
                makes it Haram. Otherwise, any doubtful one makes it Doubtful.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
            <h2 className={h2}>When a product is doubtful</h2>
            <ol>
              {STEPS.map(({ title, text }, i) => (
                <li key={title} className="relative flex gap-4 pb-6">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className="absolute top-11 -bottom-1 left-[19px] w-0.5 bg-note-border" />
                  )}
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-persimmon font-display text-lg font-extrabold"
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1 pt-1.5">
                    <h3 className={h3}>{title}</h3>
                    <p className="max-w-[40rem] text-base leading-[1.6] text-body">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-[15px] leading-[1.55] text-muted">
              If a manufacturer hasn’t replied after 7 days, our team is alerted to follow up.
            </p>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
            <h2 className={h2}>Where AI is used</h2>
            <div className={grid}>
              {AI_LISTS.map(({ title, icon: Icon, marker, items }) => (
                <div key={title} className="flex flex-col gap-4 rounded-card-lg bg-oat p-6">
                  <h3 className={h3}>{title}</h3>
                  <ul className="flex flex-col gap-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className={`flex size-7 shrink-0 items-center justify-center rounded-full ${marker}`}>
                          <Icon size={16} strokeWidth={2.8} aria-hidden="true" />
                        </span>
                        <span className="pt-0.5 text-base leading-[1.55]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-8">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
              <h2 className={h2}>Keeping verdicts current</h2>
              <p className={lead}>
                Every product is re-checked against the latest list every two months. While a re-check is pending,
                you’ll see Re-checking next to the last verdict. Every change is recorded, so you can see a
                product’s verdict history.
              </p>
            </div>
            <figure className="m-0 flex min-w-0 flex-[1_1_360px] flex-col gap-3.5 rounded-card-lg bg-white p-6">
              <figcaption className="sr-only">Example: a product being re-checked, with its verdict history.</figcaption>
              <div className="flex items-center gap-2.5">
                <VerdictPill status="HALAL" />
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-muted">
                  <Clock size={14} aria-hidden="true" />
                  Re-checking
                </span>
              </div>
              <div className="h-px bg-line" />
              <p className="text-[13px] font-bold tracking-[0.1em] text-muted uppercase">Verdict history</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <VerdictPill status="DOUBTFUL" />
                <ArrowRight size={16} className="text-muted" aria-hidden="true" />
                <span className="sr-only">changed to</span>
                <VerdictPill status="HALAL" />
                <span className="flex-1 text-right text-sm text-muted">Oct 2, 2026</span>
              </div>
            </figure>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-8">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
              <h2 className={h2}>When scholars differ</h2>
              <p className={lead}>
                Some rulings differ between the schools. When one affects a product, the verdict comes with a note so
                you can follow your madhhab.
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_360px]">
              <NoteCard>
                Shellfish: the Hanafi school holds a different view on shellfish than the other schools. Follow your
                madhhab.
              </NoteCard>
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5">
            <h2 className={h2}>Who reviews the list</h2>
            {/* placeholder: the team fills in the reviewing scholars or organization */}
            <div className="rounded-card-lg border-2 border-dashed border-field p-6 text-[17px] leading-[1.6] text-body">
              [Names of the scholars or the organization who review the ingredient list, and how to contact them.]
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
