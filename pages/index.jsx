// pages/index.jsx
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { ReviewCard } from "../components/Reviews";
import { getPublicReviews } from "../lib/reviews";
import { H1, H2, LABEL, BODY, RULED, Kicker, PageKicker } from "../components/ui";

const AREAS = [
  {
    title: "Drone Thermal",
    status: "Prototype in development",
    body: "Phoenix Overwatch, a thermal camera payload and handheld viewer that adds thermal to DJI drones that shipped without it.",
    href: "/phoenix",
    cta: "Phoenix Overwatch",
  },
  {
    title: "Radios & Comms",
    status: "In exploration",
    body: "Radio links and data paths for teams working where commercial networks are thin or absent.",
  },
  {
    title: "Off-Grid Ground Stations",
    status: "In exploration",
    body: "Portable, self-powered ground stations for viewing, recording, and relaying data away from infrastructure.",
  },
  {
    title: "Wearable Sensing",
    status: "Concept",
    body: "Compact body-worn sensors, including through-wall radar concepts, that add awareness without adding burden.",
  },
];

const PRINCIPLES = [
  ["Working Hardware First", "Build the system, prove it on the bench and in the field, then talk about it."],
  ["Off-the-Shelf Where It Counts", "Proven components integrated into something better, instead of reinventing parts that already exist."],
  ["Rapid Integration", "Designed for low-friction installs with standardized interfaces."],
  ["Production Credibility", "Controlled BOM, traveler, acceptance checklist, and traceability focus."],
];

export async function getStaticProps() {
  // Best three: highest rated first, newest first within a rating.
  const reviews = (await getPublicReviews())
    .filter((r) => r.rating >= 4)
    .sort((a, b) => b.rating - a.rating || (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 3);
  return { props: { reviews }, revalidate: 300 };
}

export default function Home({ reviews = [] }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // Respect "Reduce Motion" accessibility settings and avoid autoplay video for those users.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  return (
    <>
      <Head>
        <title>Vigilux</title>
        <meta
          name="description"
          content="Vigilux is a technology development company: thermal ISR, radios, off-grid ground stations, wearable sensing, and EDC gear, designed and built in house."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO (extended to replace removed BRAND PANEL) */}
        <section className="relative isolate overflow-hidden">
          {/* Background media */}
          <div className="absolute inset-0 -z-10">
            {!reduceMotion ? (
              <video
                className="h-full w-full object-cover object-center brightness-[0.95]"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/video/hero-poster.jpg"
              >
                {/* Prefer WebM first for size/quality, MP4 fallback for Safari */}
                <source src="/video/hero.webm" type="video/webm" />
                <source src="/video/hero.mp4" type="video/mp4" />
              </video>
            ) : (
              // Fallback for reduce-motion users (and as a safe baseline)
              <img
                src="/video/hero-poster.jpg"
                alt="Vigilux hero background"
                className="h-full w-full object-cover object-center brightness-[0.95]"
              />
            )}

            {/* Overlays for legibility + cinematic look */}
            <div className="absolute inset-0 bg-black/60" />
            {/* Slightly stronger bottom gradient since hero is taller */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/80" />
            {/* Subtle spotlight bloom (keeps it looking premium, not flat) */}
            <div className="absolute inset-0 [background:radial-gradient(60%_45%_at_50%_25%,rgba(255,255,255,0.08),transparent_60%)]" />
          </div>

          {/* Increased bottom padding to extend hero down the page */}
          <div className="mx-auto max-w-6xl px-6 pt-20 pb-32 sm:pt-28 sm:pb-44">
            <PageKicker>The Light That Never Sleeps</PageKicker>

            <h1 className={H1}>
              Technology Development for the Field
            </h1>

            <p className="mt-5 max-w-3xl lg:max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
              Vigilux designs, builds, and tests hardware in house: sensors, radios,
              ground stations, and the gear you carry every day.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#development" className="vx-btn vx-btn-primary">
                What We Build
              </a>
              <Link href="/shop" className="vx-btn">
                Shop EDC
              </Link>
            </div>
          </div>
        </section>

        {/* DEVELOPMENT AREAS */}
        <section id="development" className="vx-container pt-20 scroll-mt-24">
          <Kicker>Development</Kicker>
          <h2 className={H2}>What We Build</h2>
          <p className="mt-3 vx-muted max-w-3xl">
            One engineer, one bench, and a bias for working hardware. These are
            the areas Vigilux is developing, with an honest status on each.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {AREAS.map((a) => (
              <div key={a.title} className={`${RULED} flex flex-col`}>
                <div className="text-xs uppercase tracking-[0.18em] text-brand">
                  {a.status}
                </div>
                <div className={`mt-3 ${LABEL}`}>{a.title}</div>
                <p className={`${BODY} flex-1`}>{a.body}</p>
                {a.href && (
                  <Link href={a.href} className="mt-4 text-brand hover:underline">
                    {a.cta} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* HOW WE WORK */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Approach</Kicker>
          <h2 className={H2}>How We Work</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {PRINCIPLES.map(([title, text]) => (
              <div key={title} className={RULED}>
                <div className={LABEL}>{title}</div>
                <p className={BODY}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EDC GEAR */}
        <section className="vx-container pt-16 sm:pt-24 pb-20">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <Kicker>Shop</Kicker>
              <h2 className={H2}>EDC Gear</h2>
              <p className="mt-3 vx-muted max-w-3xl">
                The same bench also turns out holsters, mounts, and carry gear.
                Designed, printed, and tested in house. Small batches, made to
                order.
              </p>
            </div>

            <Link href="/shop" className="vx-btn">
              View All
            </Link>
          </div>

          <figure className="mt-8">
            <div className="overflow-hidden border border-white/10">
              <img
                src="/images/home/edc-bench.jpg"
                alt="Vigilux IWB sidecar holster with mag carrier on the workbench beside Vigilux stickers and a shipping box"
                className="w-full h-auto"
                width={1600}
                height={1066}
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-xs text-white/50">
              Shown with a printed test-fit model, not a firearm.
            </figcaption>
          </figure>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>

        {/* CUSTOMER REVIEWS (only once there are approved reviews) */}
        {reviews.length > 0 && (
          <section className="vx-container pb-20">
            <Kicker>Reviews</Kicker>
            <h2 className={H2}>From Our Customers</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} showProduct />
              ))}
            </div>
          </section>
        )}

        {/* CONTACT CTA */}
        <section className="vx-container pb-24">
          <div className="border-t border-white/15 pt-10">
            <Kicker>Contact</Kicker>
            <h2 className={H2}>Have a Problem Worth Building For?</h2>
            <p className="mt-3 vx-muted max-w-2xl">
              Integration work, a prototype you need stood up, or a question
              about an order. Start a conversation.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link href="/contact" className="vx-btn vx-btn-primary">
                Contact
              </Link>
              <Link href="/shop" className="vx-btn">
                Shop EDC
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
