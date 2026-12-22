// pages/index.jsx
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { ReviewCard } from "../components/Reviews";
import { getPublicReviews } from "../lib/reviews";
import { H1, H2, Kicker, PageKicker } from "../components/ui";

const PHOENIX_POINTS = [
  "A thermal camera pod that mounts to the airframe and plugs into nothing",
  "Its own video link, separate from the drone's",
  "A handheld touchscreen viewer, so you are not flying off a phone",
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
        <title>Vigilux | Thermal for the Drone You Already Fly</title>
        <meta
          name="description"
          content="Vigilux builds Phoenix Overwatch, a thermal camera payload and handheld viewer for DJI drones that shipped without thermal, plus holsters and EDC gear made to order in Southaven, Mississippi."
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
            <PageKicker>Phoenix Overwatch</PageKicker>

            <h1 className={H1}>Thermal for the Drone You Already Fly</h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
              Phoenix adds a thermal camera and a handheld viewer to DJI drones
              that shipped without one. Designed and built in Southaven,
              Mississippi.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/phoenix" className="vx-btn vx-btn-primary">
                See Phoenix
              </Link>
              <a href="#gear" className="vx-btn">
                Shop EDC Gear
              </a>
            </div>
          </div>
        </section>

        {/* PHOENIX */}
        <section className="vx-container pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="overflow-hidden border border-white/10">
              <img
                src="/images/phoenix/system-bench.jpg"
                alt="Phoenix handheld viewer with its radio and two antennas, beside the thermal air unit on the workbench"
                className="w-full h-auto"
                width={1600}
                height={1201}
                loading="lazy"
              />
            </div>

            <div>
              <Kicker>Prototype in Development</Kicker>
              <h2 className={H2}>See Heat From the Air</h2>
              <p className="mt-3 vx-muted leading-relaxed">
                Your drone flies fine. It just can&apos;t see heat. Phoenix rides
                along as its own system and puts a live thermal picture in your
                hands.
              </p>

              <ul className="mt-6 space-y-3 text-white/80">
                {PHOENIX_POINTS.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-brand" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="vx-btn vx-btn-primary">
                  Ask About Availability
                </Link>
                <Link href="/phoenix" className="vx-btn">
                  How It Works
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* EDC GEAR: what can be bought today */}
        <section id="gear" className="vx-container pt-16 sm:pt-24 pb-20 scroll-mt-24">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <Kicker>Available Now</Kicker>
              <h2 className={H2}>EDC Gear, Made to Order</h2>
              <p className="mt-3 vx-muted max-w-3xl">
                Holsters, mounts, and carry gear off the same bench. Printed,
                fitted, and tested in house, then shipped to you.
              </p>
            </div>

            <Link href="/shop" className="vx-btn">
              View All
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <figure className="mt-10">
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

        {/* CLOSE */}
        <section className="vx-container pb-24">
          <div className="border-t border-white/15 pt-10">
            <Kicker>One Bench</Kicker>
            <h2 className={H2}>Built in Southaven, Mississippi</h2>
            <p className="mt-3 vx-muted max-w-2xl">
              Every Vigilux product is designed, printed, and assembled in
              house. Have a question about an order or about Phoenix? Ask the
              person who builds it.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link href="/contact" className="vx-btn vx-btn-primary">
                Contact
              </Link>
              <Link href="/about" className="vx-btn">
                About Vigilux
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
