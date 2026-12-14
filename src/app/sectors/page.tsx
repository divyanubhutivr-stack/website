import type { Metadata } from "next";
import { SectorHub } from "@/components/SectorHub";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sector-Wise Partnerships",
  description: "How Divyanubhuti performs in tourism sites, food chains, railway stations, malls, theme parks, temples, hotels and beaches.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector-wise solutions"
        title="Wherever people wait or wander, we fit."
        lede="Divyanubhuti thrives anywhere visitors have waiting time or leisure time. Pick your industry to see how it works — and request a plan for your venue."
      />
      <section className="wrap py-24">
        <SectorHub />
      </section>
    </>
  );
}
