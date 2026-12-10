import Head from "next/head";
import Image from "next/image";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { buildYoungForwardersJsonLd } from "@/lib/structuredData";
import { isStaticPageActive } from "@/lib/staticPages";
import CheckIcon from "@/components/CheckIcon";
import CountUp from "@/components/CountUp";
import PlaceholderImage from "@/components/PlaceholderImage";
import PartnerLogoTiles from "@/components/PartnerLogoTiles";

const TITLE = "Young Forwarders Benelux: European Ports Immersion Week | Loxygen Academy";
const DESCRIPTION =
  "Port Immersion Week in Antwerp and Rotterdam, 17–21 May 2027, for forwarders aged 22–35 from CrossTrades, SeaBlue and Flyte members. Max 20 places.";

const REGISTRATION_URL =
  "https://elemental-bridge-2ed.notion.site/42fee1d5389e8120aec9f3ed5c68b472?pvs=105";
const CONTACT_EMAIL = "geert@loxygen.world";

const KEY_FACTS = [
  { value: "17–21 May", label: "Monday to Friday 2027 · 5 days on the ground" },
  { value: "22–35", label: "age range" },
  { value: "Max 20", label: "participants" },
  { value: "Members", label: "only" },
];

const EDITION_1_STATS = [
  { value: "19", label: "young forwarders" },
  { value: "13", label: "countries" },
  { value: "5/5", label: "average rating" },
  { value: "86", label: "Net Promoter Score" },
];

// Stops without a photo yet show a placeholder until Geert sends one.
const STOPS = [
  {
    title: "AProjects",
    location: "Port of Antwerp-Bruges, Belgium",
    description: "Project cargo and breakbulk.",
    image: "/images/yfb_breakbulk.webp",
  },
  {
    title: "Gosselin Logistics",
    location: "Antwerp, Genk or Wielsbeke, Belgium",
    description: "Inland terminal and container stuffing.",
    image: "/images/yfb_gosselin.webp",
    // The group walks along the bottom edge: crop from the sky, not the feet.
    imagePosition: "object-bottom",
  },
  {
    title: "NIKE European Logistics Campus",
    location: "Laakdal, Belgium",
    description: "European logistics campus, with an introduction and a warehouse visit.",
    image: "/images/yfb_nike.webp",
  },
  {
    title: "Maastricht Aachen Airport",
    location: "The Netherlands",
    description: "Air cargo, with LV Logistics Netherlands.",
    image: "/images/yfb_airfreight.webp",
  },
  {
    title: "Steder / Neele-Vat",
    location: "Rotterdam, the Netherlands",
    description: "A large-scale EU distribution centre and project forwarding.",
    image: "/images/yfb_warehousing.webp",
  },
  {
    title: "The Beacon",
    location: "Antwerp, Belgium",
    description:
      "The home of PortTech in Antwerp. An innovation hub for AI, industry and robotics; port security and resilience; logistics and supply chain tech; smart port operations; and maritime technology.",
    image: "/images/yfb_beacon.webp",
  },
  {
    title: "Combinant",
    location: "Port of Antwerp-Bruges, Belgium",
    description: "Intermodal rail terminal, connecting the port with the hinterland by rail.",
    image: "/images/yfb_combinant.webp",
  },
  {
    title: "Maasvlakte 2",
    location: "Rotterdam, the Netherlands",
    description: "The (semi-)automated container terminals, breakbulk and offshore terminals.",
    image: "/images/yfb_port_rotterdam.webp",
  },
];

const REASONS = [
  {
    icon: "book",
    title: "Learn on site.",
    text: "Build your knowledge of airfreight, seafreight, ro-ro, project cargo, intermodal, logistics, digital and sustainability.",
  },
  {
    icon: "users",
    title: "Build your network for the next 10 years.",
    text: "Meet the agents in Antwerp, Belgium and Rotterdam, the Netherlands, and young forwarders from member companies worldwide.",
  },
  {
    icon: "globe",
    title: "Discover the cities and new cultures.",
    text: "Time to visit Antwerp and Rotterdam, in a group from many countries.",
  },
  {
    icon: "briefcase",
    title: "Stay on top of your work.",
    text: "Time for emails and calls is scheduled every day.",
  },
];

const DAYS = [
  {
    weekday: "Monday",
    date: "17 May",
    activities: ["Arrival in Antwerp", "Afternoon city visit", "Welcome dinner"],
  },
  { weekday: "Tuesday", date: "18 May", activities: ["Antwerp programme"] },
  { weekday: "Wednesday", date: "19 May", activities: ["Antwerp programme"] },
  {
    weekday: "Thursday",
    date: "20 May",
    activities: ["Antwerp in the morning", "By coach to Rotterdam"],
  },
  {
    weekday: "Friday",
    date: "21 May",
    note: "Ends around 3 pm",
    activities: ["Rotterdam programme"],
  },
];

// Antwerp runs Monday to Thursday morning, Rotterdam Thursday afternoon to
// Friday. The desktop timeline uses 10 columns (two per day) so the bars can
// split Thursday in half.
const CITIES = [
  { name: "Antwerp", country: "Belgium", beforeDay: "Monday" },
  { name: "Rotterdam", country: "the Netherlands", beforeDay: "Friday" },
];

const INCLUDED = [
  "Hotel nights in 3-star city-centre hotels, with breakfast",
  "Coach transport during the week, including the optional return from Rotterdam to Antwerp on Friday",
  "All company visits",
  "Group dinners",
];

const ARRIVAL = [
  { icon: "train", text: "By train to Antwerp Central Station" },
  { icon: "car", text: "By car" },
  { icon: "plane", text: "By plane via Brussels Airport" },
];

const DEPARTURE = [
  { icon: "train", text: "By train" },
  { icon: "car", text: "By car" },
  { icon: "plane", text: "By plane from Amsterdam Airport Schiphol or Rotterdam The Hague Airport" },
  { icon: "bus", text: "Or by coach back to Antwerp (included)" },
];

// Line icons drawn from Lucide (ISC licence), inlined so the page needs no icon package.
const ICON_PATHS = {
  book: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  briefcase: (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  train: (
    <>
      <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
      <path d="m9 15-1-1" />
      <path d="m15 15 1-1" />
      <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
      <path d="m8 19-2 3" />
      <path d="m16 19 2 3" />
    </>
  ),
  car: (
    <>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  plane: (
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  ),
  bus: (
    <>
      <path d="M8 6v6" />
      <path d="M15 6v6" />
      <path d="M2 12h19.6" />
      <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
      <circle cx="7" cy="18" r="2" />
      <path d="M9 18h5" />
      <circle cx="16" cy="18" r="2" />
    </>
  ),
  passport: (
    <>
      <path d="M16 10h2" />
      <path d="M16 14h2" />
      <path d="M6.17 15a3 3 0 0 1 5.66 0" />
      <circle cx="9" cy="11" r="2" />
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </>
  ),
};

function LineIcon({ name, className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none text-brand-navy ${className}`}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function TravelList({ items }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item.text} className="flex items-start gap-3">
          <LineIcon name={item.icon} />
          <span className="text-base leading-7 text-slate-600">{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function YoungForwardersBenelux() {
  const jsonLd = buildYoungForwardersJsonLd();

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/young-forwarders-benelux`} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/young-forwarders-benelux`} />
        <meta property="og:image" content={`${SITE_URL}/images/yfb_hero_briefing_hd.jpg`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/images/yfb_hero_briefing_hd.jpg`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <main>
        {/* Intro */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pt-24 pb-16 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-display text-heading tracking-tight text-brand-navy">
                From curious to{" "}
                <span className="italic text-brand-accent">unstoppable.</span>
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Edition 2 · Monday 17 – Friday 21 May 2027
                <br />
                Antwerp, Belgium and Rotterdam, the Netherlands
              </p>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
              {KEY_FACTS.map((fact) => (
                <div key={fact.value}>
                  <p className="font-display text-stat leading-none text-brand-navy">
                    {fact.value}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">{fact.label}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-12 aspect-[21/9] w-full overflow-hidden rounded-3xl">
              <Image
                src="/images/yfb_hero_briefing_hd.webp"
                alt="Young forwarders in a briefing overlooking the port during the Young Forwarders Benelux immersion week"
                fill
                priority
                sizes="(min-width: 1024px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Edition 1 testimonial */}
        <section className="bg-grain bg-brand-navy">
          <figure className="mx-auto max-w-4xl px-6 py-28 text-center lg:px-8">
            <blockquote className="font-display text-banner leading-snug text-white">
              &ldquo;I had the opportunity to visit a wide range of logistics infrastructures
              that are normally closed to external visitors, which allowed me to gain valuable
              insights into the operations and best practices of many industry players.&rdquo;
            </blockquote>
            <figcaption className="mt-8 text-base text-white/70">
              <span className="font-semibold text-white">Alumni 2026</span>
            </figcaption>
          </figure>
        </section>

        {/* Edition 1 in numbers */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pt-24 pb-16 lg:px-8">
            <h2 className="font-display text-2xl text-brand-navy">Edition 1 in numbers</h2>
            <p className="mt-3 text-base text-slate-600">June 2026</p>
            <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
              {EDITION_1_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-stat leading-none text-brand-navy">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-3 text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stops */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="font-display text-2xl text-brand-navy">
              Where you&apos;ll go
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {STOPS.map((stop) => (
                <div
                  key={stop.title}
                  className="overflow-hidden rounded-xl bg-white shadow-card transition-transform duration-200 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  {stop.image ? (
                    <div className="relative aspect-video w-full">
                      <Image
                        src={stop.image}
                        alt={`${stop.title}, ${stop.location}`}
                        fill
                        sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                        className={`object-cover ${stop.imagePosition ?? ""}`}
                      />
                    </div>
                  ) : (
                    <PlaceholderImage
                      label="Photo to come"
                      className="aspect-video w-full rounded-none border-0"
                    />
                  )}
                  <div className="p-8">
                    <h3 className="font-display text-xl text-brand-navy">{stop.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{stop.location}</p>
                    <p className="mt-3 text-base leading-7 text-slate-600">{stop.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 text-base text-slate-600">
              More stops to be announced. Programme subject to change.
            </p>
          </div>
        </section>

        {/* Why join */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <h2 className="font-display text-2xl text-brand-navy">Why join?</h2>
                <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
                  {REASONS.map((reason) => (
                    <div key={reason.title} className="flex items-start gap-4">
                      <LineIcon name={reason.icon} className="mt-0.5 h-7 w-7" />
                      <div>
                        <h3 className="text-base font-semibold text-brand-navy">{reason.title}</h3>
                        <p className="mt-2 text-base leading-7 text-slate-600">{reason.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="bg-grain self-start rounded-xl bg-brand-navy p-8 lg:mt-16">
                <blockquote className="font-display text-banner leading-snug text-white">
                  &ldquo;New horizons, great connections and even more knowledge.&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm text-white/70">
                  <span className="font-semibold text-white">Alumni 2026</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* How the week runs */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="font-display text-2xl text-brand-navy">How the week runs</h2>
            <div className="mt-12 rounded-xl bg-white px-6 py-8 shadow-card sm:px-10 md:py-12">
              {/* Desktop: horizontal timeline */}
              <div className="hidden md:grid md:grid-cols-10">
                {DAYS.map((item) => (
                  <div key={item.date} className="col-span-2 px-2 pb-5 text-center">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {item.weekday}
                    </p>
                    <p className="mt-1 font-display text-2xl leading-tight text-brand-navy lg:text-3xl">
                      {item.date}
                    </p>
                  </div>
                ))}

                <div aria-hidden="true" className="relative col-span-10 mb-5 grid grid-cols-5">
                  <span className="absolute left-[10%] right-[10%] top-1/2 h-0.5 -translate-y-1/2 bg-brand-navy/15" />
                  {DAYS.map((item) => (
                    <span key={item.date} className="relative flex justify-center">
                      <span className="h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-navy ring-2 ring-brand-navy" />
                    </span>
                  ))}
                </div>

                <p className="col-span-7 mr-0.5 flex flex-wrap items-baseline gap-x-1.5 rounded-l-lg bg-brand-navy px-4 py-3 font-semibold text-white">
                  Antwerp<span className="text-sm font-normal text-white/75">Belgium</span>
                </p>
                <p className="col-span-3 flex flex-wrap items-baseline gap-x-1.5 rounded-r-lg bg-brand-navy/10 px-4 py-3 font-semibold text-brand-navy">
                  Rotterdam
                  <span className="text-sm font-normal text-brand-navy/70">the Netherlands</span>
                </p>

                {DAYS.map((item) => (
                  <ul
                    key={item.date}
                    className="col-span-2 mt-6 space-y-1.5 px-2 text-center text-sm leading-6 text-slate-600"
                  >
                    {item.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                    {item.note && <li className="font-semibold text-brand-navy">{item.note}</li>}
                  </ul>
                ))}
              </div>

              {/* Mobile: the same timeline, stacked */}
              <ol className="space-y-6 md:hidden">
                {DAYS.map((item) => {
                  const city = CITIES.find((c) => c.beforeDay === item.weekday);
                  return (
                    <li key={item.date}>
                      {city && (
                        <p
                          className={`mb-6 flex flex-wrap items-baseline gap-x-1.5 rounded-lg px-4 py-3 font-semibold ${
                            city.name === "Antwerp"
                              ? "bg-brand-navy text-white"
                              : "bg-brand-navy/10 text-brand-navy"
                          }`}
                        >
                          {city.name}
                          <span className="text-sm font-normal opacity-75">{city.country}</span>
                        </p>
                      )}
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {item.weekday}
                      </p>
                      <p className="mt-1 font-display text-2xl leading-tight text-brand-navy">
                        {item.date}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.activities.join(" · ")}
                        {item.note && (
                          <span className="font-semibold text-brand-navy"> · {item.note}</span>
                        )}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
            <p className="mt-6 text-sm text-slate-500">Programme subject to change.</p>
          </div>
        </section>

        {/* What's included & fee */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <h2 className="font-display text-2xl text-brand-navy">What&apos;s included</h2>
                <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-base leading-7 text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-base text-slate-600">
                  Flights and travel to Antwerp are not included.
                </p>
              </div>

              <div className="self-start rounded-xl bg-white p-8 shadow-card">
                <h2 className="font-display text-2xl text-brand-navy">Fee</h2>
                <p className="mt-6 font-display text-stat leading-none text-brand-navy">
                  EUR 1,995
                </p>
                <p className="mt-3 text-sm text-slate-500">excl. VAT per participant</p>
              </div>
            </div>
          </div>
        </section>

        {/* Getting there and back */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="font-display text-2xl text-brand-navy">Getting there and back</h2>
            <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
              <div>
                <h3 className="font-display text-xl text-brand-navy">
                  Arrival in Antwerp, Belgium · Monday 17 May
                </h3>
                <TravelList items={ARRIVAL} />
              </div>
              <div>
                <h3 className="font-display text-xl text-brand-navy">
                  Departure from Rotterdam, the Netherlands · Friday 21 May
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  The programme ends around 3 pm, so plan onward travel from late afternoon.
                </p>
                <TravelList items={DEPARTURE} />
              </div>
            </div>

            <div className="mt-12 flex items-start gap-4 rounded-xl bg-white p-8 shadow-card">
              <LineIcon name="passport" className="mt-0.5 h-7 w-7" />
              <div>
                <h3 className="text-base font-semibold text-brand-navy">Visa</h3>
                <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">
                  Belgium and the Netherlands are in the Schengen area. Depending on your
                  nationality, you may need a Schengen visa. Please check the requirements in
                  good time before you travel.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Eligibility & CTA */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-8">
            <div className="bg-grain rounded-3xl bg-brand-navy px-6 py-20 text-center">
              <p className="mx-auto max-w-4xl font-display text-banner tracking-tight text-white">
                Open exclusively to forwarders aged 22–35 working at member companies of
                CrossTrades, SeaBlue Project Logistics Network or Flyte.
              </p>
              <PartnerLogoTiles size="sm" className="mt-8" />
              <p className="mx-auto mt-8 max-w-md text-white/70">
                Import, export and operations profiles.
              </p>
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-brand-navy hover:bg-white/90"
              >
                Reserve your place
              </a>
              <p className="mt-6 text-white/70">
                Questions?{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Young%20Forwarders%20Benelux%202027`}
                  className="font-semibold text-white underline underline-offset-4 hover:text-white/90"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const isActive = await isStaticPageActive("young-forwarders-benelux");
  if (!isActive) return { notFound: true };
  return { props: {}, revalidate: 60 };
}
