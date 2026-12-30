import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, LINKEDIN_URL, ORGANIZATION_ID } from "@/lib/seo";
import { stripMarkdown } from "@/lib/headings";

const COURSE_TOPICS = [
  {
    name: "BESS Logistics",
    description:
      "Transport, safety and compliance training for battery energy storage system logistics.",
    url: `${SITE_URL}/bess-logistics-training`,
  },
  {
    name: "Breakbulk Operations",
    description:
      "Planning and executing breakbulk and project cargo movements across international trade lanes.",
    url: `${SITE_URL}/breakbulk-training`,
  },
  {
    name: "International Trade & Transport",
    description:
      "International trade rules, documentation and multimodal transport for freight forwarders.",
    url: `${SITE_URL}/courses/international-trade-and-transport`,
  },
  {
    name: "Supply Chain Fundamentals",
    description:
      "The fundamentals of supply chain management and freight forwarding.",
  },
];

export function buildCourseDetailJsonLd(course, url) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: stripMarkdown(course.description) || undefined,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    url,
  };

  const offers = (
    course.tiers?.length > 0
      ? course.tiers.map((tier) => ({
          "@type": "Offer",
          name: tier.label,
          price: String(tier.price),
          priceCurrency: "EUR",
          url,
        }))
      : course.price
        ? [{ "@type": "Offer", price: String(course.price), priceCurrency: "EUR", url }]
        : []
  );

  if (offers.length > 0) {
    schema.offers = offers.length === 1 ? offers[0] : offers;
  }

  return schema;
}

function courseSchema(topic) {
  return {
    "@type": "Course",
    name: topic.name,
    description: topic.description,
    url: topic.url,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
  };
}

const PROGRAMMES = [
  {
    name: "E-learning",
    description:
      "On-demand courses covering trade compliance, documentation and freight operations.",
  },
  {
    name: "Micro-learnings",
    description:
      "Bite-sized lessons delivered year-round, for teams learning in the flow of work.",
  },
  {
    name: "Breakbulk Training",
    description:
      "Webinars on planning and executing breakbulk and project cargo movements.",
  },
  {
    name: "BESS Logistics Training",
    description:
      "Transport, safety and compliance training for battery energy storage system logistics.",
  },
  {
    name: "Young Forwarders Benelux",
    description:
      "A European Ports Immersion Week for the next generation of Benelux freight forwarders.",
  },
  {
    name: "North Africa Learning Trip 2026",
    description:
      "Boots-on-the-ground logistics learning across Egypt, Tunisia and Morocco.",
  },
];

export function buildAcademyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PROGRAMMES.map((programme, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: courseSchema(programme),
    })),
  };
}

function courseInstanceItemListJsonLd(courses) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        ...courseSchema(course),
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: course.courseMode,
          inLanguage: course.inLanguage,
          ...(course.startDate ? { startDate: course.startDate } : {}),
          ...(course.endDate ? { endDate: course.endDate } : {}),
        },
      },
    })),
  };
}

export function buildUpcomingCoursesJsonLd(upcomingCourses) {
  return courseInstanceItemListJsonLd(
    upcomingCourses.map((course) => ({
      name: course.title,
      description: stripMarkdown(course.description),
      courseMode: course.type === "immersive" ? "onsite" : "online",
      inLanguage: "en",
      ...(course.available_at ? { startDate: course.available_at.slice(0, 10) } : {}),
    }))
  );
}

const BREAKBULK_TIERS = [
  {
    name: "Breakbulk Micro Learnings",
    description:
      "Bite-sized breakbulk knowledge delivered through short webinars.",
    courseMode: "online",
    inLanguage: "en",
    startDate: "2026-06",
  },
  {
    name: "Breakbulk Essentials",
    description:
      "A comprehensive foundation course for freight forwarders handling breakbulk cargo.",
    courseMode: "online",
    inLanguage: "en",
  },
  {
    name: "Breakbulk PRO",
    description: "Advanced breakbulk training for experienced freight professionals.",
    courseMode: "online",
    inLanguage: "en",
  },
];

export function buildBreakbulkJsonLd() {
  return courseInstanceItemListJsonLd(BREAKBULK_TIERS);
}

export function buildYoungForwardersJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Young Forwarders Benelux: European Ports Immersion Week",
    description:
      "A 5-day Port Immersion Week in Antwerp (Belgium) and Rotterdam (the Netherlands) for forwarders aged 22–35 at member companies of CrossTrades, SeaBlue Project Logistics Network or Flyte. Max 20 participants.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: "1995",
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: "1995",
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
      },
      url: `${SITE_URL}/young-forwarders-benelux`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: "Young Forwarders Benelux, Edition 2",
      courseMode: "onsite",
      inLanguage: "en",
      startDate: "2027-05-17",
      endDate: "2027-05-21",
      maximumAttendeeCapacity: 20,
      location: [
        {
          "@type": "Place",
          name: "Antwerp",
          address: { "@type": "PostalAddress", addressLocality: "Antwerp", addressCountry: "BE" },
        },
        {
          "@type": "Place",
          name: "Rotterdam",
          address: { "@type": "PostalAddress", addressLocality: "Rotterdam", addressCountry: "NL" },
        },
      ],
    },
    audience: {
      "@type": "Audience",
      audienceType: "Freight forwarders aged 22-35",
    },
  };
}

export function buildNorthAfricaLearningTripJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "North Africa Learning Trip 2026",
    description:
      "Boots-on-the-ground logistics learning across Egypt, Tunisia and Morocco. Six days inside the operations of three hosts who run these corridors for a living. Ten places.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      inLanguage: "en",
      startDate: "2026-11-29",
      endDate: "2026-12-04",
      location: {
        "@type": "Place",
        name: "Egypt, Tunisia and Morocco",
      },
      maximumAttendeeCapacity: 10,
    },
    audience: {
      "@type": "Audience",
      audienceType: "Logistics professionals",
    },
  };
}

export function buildSustainabilityAwardJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Loxygen Sustainability Award 2026",
    description:
      "An award recognising freight forwarders' environmental, social and governance initiatives. The 2026 winners were announced at the CrossTrades and SeaBlue Project Logistics Network AGMs in Ho Chi Minh City.",
    // Search Console flags eventStatus/endDate/location.address as missing —
    // Event's default status when nothing has changed, and an image we
    // already have and use as this page's own og:image.
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    startDate: "2026-09",
    image: `${SITE_URL}/images/sustainability-award.jpg`,
    location: {
      "@type": "Place",
      name: "CrossTrades and SeaBlue Project Logistics Network AGMs",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
  };
}

const FOUNDERS = [
  {
    name: "Geert De Wilde",
    jobTitle: "Co-founder",
    description:
      "35+ years in the maritime industry, with C-level positions in freight forwarding and digital supply chain platforms.",
  },
  {
    name: "Rik Spruyt",
    jobTitle: "Co-founder",
    description:
      "35+ years in the maritime industry; founder of the CrossTrades and SeaBlue Project Logistics Network partner networks.",
  },
];

export function buildAboutUsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "Loxygen BV",
    url: SITE_URL,
    foundingDate: "2024",
    foundingLocation: "Belgium",
    "@id": ORGANIZATION_ID,
    sameAs: [LINKEDIN_URL],
    employee: FOUNDERS.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.jobTitle,
      description: founder.description,
    })),
  };
}

export function buildBessCourseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "BESS Logistics Training",
    description:
      "Live webinar series on the transport, safety and compliance of battery energy storage systems, co-produced by Loxygen and Portilog. Edition 4 covers black mass, the import wave and the EU battery passport.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: "Edition 4",
      courseMode: "online",
      inLanguage: "en",
      startDate: "2026-12-09T09:00:00+01:00",
      endDate: "2026-12-09T12:00:00+01:00",
      instructor: [
        { "@type": "Person", name: "Hilde Lenaerts", affiliation: "LagoMax" },
        { "@type": "Person", name: "Geert De Wilde", affiliation: SITE_NAME },
      ],
    },
    offers: {
      "@type": "Offer",
      price: "350",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/bess-logistics-training`,
    },
  };
}

export const BESS_FAQ = [
  {
    question: "What is UN 3536 and why does it matter for freight forwarders?",
    answer:
      "UN 3536 is the IMDG Code classification covering lithium batteries installed in cargo transport units, such as BESS containers. It differs from UN 3480 and UN 3481, and misclassification is a common source of shipment delays.",
  },
  {
    question: "Can all shipping lines carry BESS containers?",
    answer:
      "No. Some major carriers refuse BESS cargo entirely, and acceptance varies by route and vessel type. The training covers how to navigate this fragmented landscape.",
  },
  {
    question: "What are the new IMDG UN numbers coming for BESS?",
    answer:
      "IMDG Amendment 43-26 introduces new UN numbers, including UN 3558 for damaged or defective lithium batteries and UN 3564 for sodium-ion batteries.",
  },
  {
    question: "What does the EU battery passport change for importers?",
    answer:
      "From February 2027 every industrial battery above 2 kWh placed on the EU market needs machine-readable passport data. Responsibility sits with whoever places the battery on the market — for Chinese imports, the European importer. Getting raw-material data from Asian producers can take months, so the work starts now.",
  },
  {
    question: "What is black mass, and why does 9 December 2026 matter?",
    answer:
      "Black mass is the material recovered from processed end-of-life batteries. Under Commission Delegated Decision (EU) 2025/934, which updates the EU List of Waste, black mass is classified as hazardous waste in the EU from 9 December 2026. It then moves as a regulated hazardous-waste shipment, and exports to non-OECD countries are effectively barred — which turns end-of-life logistics into a compliance question and a new service line for forwarders.",
  },
];

export function buildBessFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BESS_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildMicroLearningsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Micro-learnings",
    description:
      "Bite-sized logistics and freight forwarding lessons delivered year-round, for teams learning in the flow of work.",
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    offers: {
      "@type": "Offer",
      price: "190",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/micro-learnings`,
    },
  };
}

export const HELP_FAQ = [
  {
    question: "How do I create an account?",
    answer:
      "Click \"Sign in\" in the top navigation, then follow the link to create an account. You'll need it for micro-learnings. E-learning courses are on our separate platform, academy.loxygen.world, so you don't need a loxygen.world account for those.",
  },
  {
    question: "How do I purchase a course, webinar or subscription?",
    answer:
      "Open the course, webinar or programme page and follow the checkout link. Payment is handled securely by Stripe, and you'll receive a confirmation email once it's complete.",
  },
  {
    question: "Where do I find my e-learning courses after I've bought them?",
    answer:
      "E-learning courses are bought and followed on our separate platform, academy.loxygen.world. Go there to find your courses.",
  },
  {
    question: "After subscribing to micro-learnings, how do I get access?",
    answer:
      "After your subscription payment is confirmed, we set up your account and send the login details to the email address you used at checkout. This is a manual step on our side, so allow up to one business day.",
  },
  {
    question: "How do I register for a webinar or immersive programme?",
    answer:
      "Each webinar and immersive programme page has its own registration or checkout link, along with dates, seat limits and eligibility where relevant.",
  },
  {
    question: "Who do I contact if I still need help?",
    answer:
      "Reach us any time through the contact page, or email geert@loxygen.world directly.",
  },
];

export function buildHelpFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HELP_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBlogPostJsonLd(post) {
  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImageUrl || DEFAULT_OG_IMAGE,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: "en",
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: post.category,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": ORGANIZATION_ID,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
  };
}

// Rendered on every page by _app.js. Other schema blocks refer to it by
// ORGANIZATION_ID rather than repeating these details.
export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: "Loxygen BV",
    url: SITE_URL,
    // No dedicated logo asset exists yet (navbar uses styled text, not an
    // image) — favicon.png is a real file at least, though at 64x64 it's
    // below Google's recommended 112x112 minimum for this field.
    logo: `${SITE_URL}/favicon.png`,
    description:
      "Loxygen Academy is a logistics training platform helping freight forwarders and supply chain teams build practical, job-ready expertise.",
    email: "geert@loxygen.world",
    foundingDate: "2024",
    foundingLocation: "Belgium",
    sameAs: [LINKEDIN_URL],
  };
}

export function buildHomepageJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: COURSE_TOPICS.map((topic, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: courseSchema(topic),
      })),
    },
  ];
}
