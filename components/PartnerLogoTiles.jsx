import Image from "next/image";

// The three partner networks, each on its brand-colour tile. Used by the
// homepage "Exclusive partner of" strip and the YFB eligibility banner.
export const PARTNERS = [
  {
    name: "CrossTrades",
    logo: "/images/crosstrades-logo-white.png",
    width: 1107,
    height: 483,
    boxBg: "bg-[#2764DD]",
    url: "https://crosstradesnetwork.com",
  },
  {
    name: "SeaBlue Project Logistics Network",
    logo: "/images/seablue-logo-white.png",
    width: 1000,
    height: 510,
    boxBg: "bg-[#394F78]",
    url: "https://seabluenetwork.com",
  },
  {
    name: "Flyte",
    logo: "/images/flyte-weblogo.svg",
    width: 264,
    height: 135,
    boxBg: "bg-[#FFBA00]",
    url: "https://flyte.network",
  },
];

const SIZES = {
  md: { gap: "gap-10", tile: "h-24 w-44 px-6", logo: "h-14" },
  sm: { gap: "gap-4 sm:gap-6", tile: "h-16 w-32 px-4", logo: "h-9" },
};

export default function PartnerLogoTiles({ size = "md", className = "" }) {
  const s = SIZES[size];
  return (
    <div className={`flex flex-wrap items-center justify-center ${s.gap} ${className}`}>
      {PARTNERS.map((partner) => (
        <a
          key={partner.name}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={partner.name}
          className={`flex items-center justify-center rounded-lg transition-opacity hover:opacity-90 ${s.tile} ${partner.boxBg}`}
        >
          <Image
            src={partner.logo}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            className={`w-auto max-w-full object-contain ${s.logo}`}
          />
        </a>
      ))}
    </div>
  );
}
