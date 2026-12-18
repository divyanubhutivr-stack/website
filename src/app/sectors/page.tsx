import type { Metadata } from "next";
import { SectorHub } from "@/components/SectorHub";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sector-Wise Partnerships",
  description: "Revenue benchmarks and setup guides for tourism sites, food & restaurant chains, railway stations, shopping malls, snow cities and temples.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector-wise solutions"
        title="Wherever people wait or wander, we fit."
        lede="Six sectors, each with a revenue benchmark. Tap a sector to open its strategy guide: where setups succeed, what qualifies, and how to apply."
      />
      <section className="wrap py-24">
        <SectorHub />
      </section>
    </>
  );
}
