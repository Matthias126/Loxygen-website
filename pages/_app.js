import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/next";
import { SessionProvider } from "next-auth/react";
import { Inter, Instrument_Serif } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import CookieConsent from "@/components/CookieConsent";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import {
  getStoredConsent,
  subscribeToConsentChange,
  getServerConsentSnapshot,
} from "@/lib/cookieConsent";
import { buildOrganizationJsonLd } from "@/lib/structuredData";

// Site-wide Organization schema (with the LinkedIn sameAs); every other
// schema block on the site references it by @id.
const ORGANIZATION_JSON_LD = buildOrganizationJsonLd();

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();
  const consent = useSyncExternalStore(
    subscribeToConsentChange,
    getStoredConsent,
    getServerConsentSnapshot
  );
  const analyticsAllowed = consent === "accepted";

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    let cancelled = false;
    let cleanup;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { initScrollReveal }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("@/lib/scrollReveal"),
      ]);
      if (cancelled) return;
      cleanup = initScrollReveal(gsap, ScrollTrigger);
    })();

    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
  }, [router.asPath]);

  return (
    <SessionProvider session={session}>
      <div className={`${inter.variable} ${instrumentSerif.variable} font-sans`}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <script
            key="organization-jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
          />
        </Head>
        <Navbar />
        <Component {...pageProps} />
        <Footer />
        <BackToTopButton />
        <CookieConsent />
        {analyticsAllowed ? (
          <>
            <Analytics />
            <GoogleAnalytics />
          </>
        ) : null}
      </div>
    </SessionProvider>
  );
}
