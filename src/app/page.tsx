import Link from "next/link";
import { HalalFactsPanel } from "@/components/HalalFactsPanel";
import { Lattice } from "@/components/site/Lattice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

const EXAMPLE_ROWS = [
  { name: "Sugar", note: "Plant source", status: "HALAL" },
  { name: "Soy lecithin", note: "Plant source", status: "HALAL" },
  { name: "Natural flavors", note: "No alcohol, confirmed", status: "HALAL" },
  { name: "Gelatin", note: "Source unknown", status: "DOUBTFUL" },
] as const;

export default function Home() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Lattice />
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 content-start gap-14 px-6 pt-10 pb-16 lg:grid-cols-[600px_1fr] lg:gap-[84px] lg:px-20 lg:pt-[46px]">
        <section>
          <h1 className="font-display text-[44px] leading-[1.02] tracking-[-0.01em] text-ink sm:text-[64px] lg:mt-1.5 lg:text-[84px]">
            The label every package <span className="text-teal">should carry.</span>
          </h1>
          <p className="mt-5 mb-8 max-w-[560px] text-lg leading-normal opacity-85 lg:mt-[22px] lg:text-[21px]">
            Luqmah checks every ingredient against a scholar-reviewed list and tells you why. When a
            source is unknown, it says DOUBTFUL and asks the manufacturer.
          </p>
          <div className="mx-1 flex w-fit flex-col items-start gap-3 bg-panel sm:flex-row sm:items-center sm:gap-4 py-[18px] pr-6 pl-[18px] text-lg leading-[1.2] font-bold text-ink outline-1 outline-offset-4 outline-gold lg:text-[21px]">
            <span className="bg-teal px-3 py-2 text-[15px] font-black tracking-[0.08em] whitespace-nowrap text-panel uppercase">
              Coming soon
            </span>
            <span>The Luqmah app for iPhone and Android</span>
          </div>
          <Link
            href="/how-verdicts-work"
            className="mt-7 block w-fit text-lg font-bold text-teal underline underline-offset-[5px]"
          >
            How verdicts work
          </Link>
        </section>
        <div className="mx-2.5 lg:order-first lg:mx-0 lg:[&>section]:h-full">
          <HalalFactsPanel
            productName="Gummy Bears"
            summary="4 ingredients checked"
            rows={[...EXAMPLE_ROWS]}
            verdict="DOUBTFUL"
            footnote="Checked against a scholar-reviewed ingredient list. Manufacturer asked about gelatin. Example product."
            animate
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
