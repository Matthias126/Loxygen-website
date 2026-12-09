import PartnerLogoTiles from "@/components/PartnerLogoTiles";

export default function PartnerLogos() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14 text-center lg:px-8">
        <p className="text-sm font-medium text-slate-400">Exclusive partner of</p>
        <PartnerLogoTiles className="mt-8" />
      </div>
    </section>
  );
}
