import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Heart,
  Info,
  Mail,
  Scale,
  Smartphone,
  User,
  type LucideIcon,
} from "lucide-react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/Button";
import { IngredientChip } from "@/components/ui/IngredientChip";
import { ProductCard } from "@/components/ui/ProductCard";
import { VERDICT } from "@/components/ui/verdict";
import { VerdictBanner } from "@/components/ui/VerdictBanner";

const APP_STORE_URL = "#"; // placeholder: App Store listing not live yet
const GOOGLE_PLAY_URL = "#"; // placeholder: Google Play listing not live yet
const DONATE_URL = "#"; // placeholder: donation provider not decided yet

const h2 = "font-display text-[length:clamp(1.75rem,1.2rem+1.2vw,2.25rem)] leading-[1.15] font-extrabold";
const h3 = "font-display text-xl leading-[1.25] font-extrabold";
const cardText = "text-base leading-[1.55] text-body";
const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 md:gap-5";

const DIFFERENT: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BookOpen,
    title: "Scholar-reviewed, not AI-guessed",
    text: "Every verdict comes from an ingredient list curated by scholars. No AI decides whether your food is halal.",
  },
  {
    icon: VERDICT.DOUBTFUL.icon,
    title: "Honest about uncertainty",
    text: "If an ingredient’s source can’t be confirmed, like gelatin or natural flavors, Luqmah says Doubtful instead of guessing.",
  },
  {
    icon: Info,
    title: "The reason, not just the answer",
    text: "You see which ingredients matter and why, not just a single label.",
  },
  {
    icon: Mail,
    title: "We go to the source",
    text: "For doubtful products, Luqmah emails the manufacturer to ask how the ingredient is made.",
  },
  {
    icon: User,
    title: "People make the final call",
    text: "AI only helps read the manufacturer’s reply. A scholar or admin reviews it before any verdict changes, and people following the product are notified.",
  },
  {
    icon: Scale,
    title: "Respects different views",
    text: "Where scholars differ, like on shellfish for Hanafis, the verdict comes with a note so you can follow your madhhab.",
  },
];

const STEPS = [
  { title: "Scan the barcode", text: "Point your camera at any packaged food sold in the US." },
  { title: "See the verdict and why", text: "Halal, Doubtful or Haram, with the ingredients that decided it." },
  {
    title: "Follow doubtful products",
    text: "We ask the manufacturer, and you’re notified once a person confirms the verdict.",
  },
];

/** The app's Doubtful verdict screen (design-source/Result.dc.html) with its sample data. A static picture. */
function ExampleVerdictScreen() {
  return (
    <figure className="m-0 flex h-[844px] w-[390px] flex-col overflow-hidden rounded-[52px] bg-oat shadow-[0_0_0_10px_var(--lq-ink),0_40px_80px_rgba(42,24,16,0.22)]">
      <figcaption className="sr-only">Example: the Doubtful verdict screen in the app, with sample data.</figcaption>
      <div className="flex shrink-0 items-center justify-between px-4 pt-[52px] pb-2">
        <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} strokeWidth={2.2} />
        </span>
        <p className="font-display text-lg font-bold">Verdict</p>
        <span className="size-11" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-5 pt-2">
        <ProductCard name="Chewy Granola Bars" company="[Brand]" barcode="[barcode]" />
        <VerdictBanner status="DOUBTFUL" summary="We can’t confirm where 2 ingredients come from yet." />
        <div className="flex flex-col gap-2">
          <p className="pl-1 text-xs font-bold tracking-[0.12em] text-muted uppercase">Why</p>
          <div className="flex flex-col gap-3 rounded-card bg-white p-4">
            <div className="flex flex-wrap gap-2">
              <IngredientChip status="DOUBTFUL">Mono- and Diglycerides</IngredientChip>
              <IngredientChip status="DOUBTFUL">Natural Flavors</IngredientChip>
            </div>
            <p className="text-sm leading-normal text-body">
              Mono- and Diglycerides: can come from plant or animal fat; source not stated. Natural Flavors: source
              and carrier not stated.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-card bg-white p-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-butter">
            <Mail size={18} aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-base font-bold">What happens next</p>
            <p className="text-sm leading-[1.45] text-body">
              We ask the manufacturer how these are made. A scholar or admin reviews their reply before the verdict
              changes.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3 rounded-card bg-white px-4 py-3.5">
            <span className="flex-1 text-[15px] font-semibold">All ingredients (16)</span>
            <ChevronRight size={18} strokeWidth={2.2} className="text-muted" aria-hidden="true" />
          </div>
          <p className="px-1 text-xs leading-[1.4] text-muted">
            Ingredients from Open Food Facts · Next re-check Jan 16, 2027
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2 px-5 pt-3 pb-[34px]">
        <span className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-persimmon font-display text-[19px] font-extrabold">
          <Bell size={22} aria-hidden="true" />
          Follow this product
        </span>
        <p className="text-center text-[13px] text-muted">We’ll notify you when the verdict changes.</p>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-oat text-ink">
      <SiteHeader />
      <main>
        <section className="px-6 pt-10 pb-14 md:pt-12 md:pb-16 lg:pt-8 lg:pb-12">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                {["Free", "Scholar-reviewed", "US products"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-note-border bg-white px-3 py-1.5 text-sm font-semibold"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <h1 className="font-display text-[length:clamp(2.125rem,1rem+3vw,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.01em]">
                Know what’s in every bite.
              </h1>
              <p className="max-w-[36rem] text-[17px] leading-[1.6] text-body lg:text-lg">
                Luqmah checks whether packaged food sold in the US is halal. Scan a barcode to see the verdict and
                the ingredients behind it.
              </p>
              <div id="download" className="flex flex-wrap gap-3">
                <Button href={APP_STORE_URL}>
                  <Smartphone size={20} aria-hidden="true" />
                  Download for iPhone
                </Button>
                <Button href={GOOGLE_PLAY_URL} variant="secondary">
                  <Smartphone size={20} aria-hidden="true" />
                  Download for Android
                </Button>
              </div>
              <p className="text-sm text-muted">No ads. Built by volunteers and funded by donations.</p>
            </div>
            {/* zoom (not transform) so the layout box shrinks too; smaller on short laptop screens */}
            <div className="flex min-w-0 justify-center [zoom:0.72] lg:[zoom:0.75] [@media(min-width:1024px)_and_(max-height:740px)]:[zoom:0.62]">
              <ExampleVerdictScreen />
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-3">
            <h2 className={h2}>What makes Luqmah different</h2>
            <p className="mb-5 max-w-[42rem] text-[17px] leading-[1.6] text-body">
              We built Luqmah around the things we felt were missing from halal scanners.
            </p>
            <div className={grid}>
              {DIFFERENT.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex flex-col gap-3 rounded-card-lg bg-oat p-6">
                  <span className="flex size-11 items-center justify-center rounded-full bg-peach">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className={h3}>{title}</h3>
                  <p className={cardText}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 md:gap-8">
            <h2 className={h2}>How it works</h2>
            <ol className={grid}>
              {STEPS.map(({ title, text }, i) => (
                <li key={title} className="flex flex-col gap-2.5 rounded-card-lg bg-white p-6">
                  <span aria-hidden="true" className="font-display text-4xl leading-none font-extrabold text-persimmon">
                    {i + 1}
                  </span>
                  <h3 className={h3}>{title}</h3>
                  <p className={cardText}>{text}</p>
                </li>
              ))}
            </ol>
            <Link
              href="/how-verdicts-work"
              className="inline-flex min-h-11 items-center gap-2 self-start text-[17px] font-bold text-ember underline hover:text-ink"
            >
              Read how verdicts work
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="donate" className="bg-ink px-6 py-14 text-oat md:py-16">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
              <h2 className={h2}>Free, with no ads</h2>
              <p className="max-w-[40rem] text-[17px] leading-[1.6] text-on-dark-body">
                Luqmah is built by volunteers and funded by donations. Your support pays for the servers and the
                emails we send to manufacturers.
              </p>
            </div>
            <Button href={DONATE_URL}>
              <Heart size={20} aria-hidden="true" />
              Donate
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
