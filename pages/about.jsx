// pages/about.jsx
import Head from "next/head";
import Link from "next/link";
import { H2, LABEL, BODY, RULED, Kicker, PageKicker } from "../components/ui";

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

const PRIORITIES = [
  "Operational reliability and repeatable performance",
  "Low-friction integration for small UAS platforms",
  "Design-to-cost discipline with scalable manufacturing",
  "Security posture that can mature with customers",
];

export default function About() {
  return (
    <>
      <Head>
        <title>About | Vigilux</title>
        <meta
          name="description"
          content="Learn about Vigilux Systems LLC, our mission, and founder Ayden Ashwill’s focus on mission-ready sensing systems."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO: brand banner (logo and tagline are part of the image) */}
        <section className="relative overflow-hidden border-b border-white/10">
          <img
            src="/images/about/hero-banner.jpg"
            alt="Vigilux Systems. The Light That Never Sleeps. Thermal camera pod, handheld ground station, drone, holster, and mag carrier at dusk."
            className="block w-full h-[240px] sm:h-auto object-cover object-center"
          />
        </section>

        <section className="vx-container pt-12 sm:pt-16">
          <h1 className="sr-only">The Light That Never Sleeps</h1>

          <PageKicker>About Vigilux</PageKicker>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
            Vigilux builds mission-ready sensing systems engineered for
            reliability, scalability, and operational credibility.
          </p>
        </section>

        {/* MISSION */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Mission</Kicker>
          <h2 className={H2}>Built for Real-World Deployment</h2>

          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-white/80 leading-relaxed">
                Vigilux exists to close the gap between high-cost legacy ISR
                systems and what operators actually need: reliable sensing,
                practical integration, and scalable production that can support
                fielding, not just demonstrations.
              </p>

              <p className="mt-5 text-white/80 leading-relaxed">
                Vigilux focuses on disciplined engineering, design-to-cost execution,
                and measurable performance. The goal is systems that hold up under
                operational constraints and remain credible to defense buyers,
                partners, and national security stakeholders.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className={RULED}>
                <div className={LABEL}>What We Prioritize</div>
                <ul className="mt-4 space-y-3 text-white/70">
                  {PRIORITIES.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-brand" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE BUILD (moved here from the homepage) */}
        <section className="vx-container pt-16 sm:pt-24">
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

        {/* WORKSHOP */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Workshop</Kicker>
          <h2 className={H2}>Where It Gets Built</h2>
          <p className="mt-3 vx-muted max-w-3xl">
            Every Vigilux product is designed, printed, and assembled in-house,
            on this bench. Prototypes get built, tested, and rebuilt here before
            anything ships.
          </p>

          <div className="mt-8 overflow-hidden border border-white/10">
            <img
              src="/images/about/workshop-bench.jpg"
              alt="The Vigilux workbench, with printed parts bins on the wall and a prototype in the foreground"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="vx-container py-16 sm:py-24">
          <Kicker>Leadership</Kicker>
          <h2 className={H2}>Ayden Ashwill</h2>
          <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/60">
            President &amp; Founder
          </p>

          <div className="mt-8 max-w-3xl">
            <p className="text-white/80 leading-relaxed">
              Ayden Ashwill is the President and Founder of Vigilux, where he
              leads company strategy, product direction, and system-level
              engineering. He brings a background in mechanical engineering
              with direct exposure to aircraft engineering, combined with
              hands-on experience across unmanned systems, sensing payloads,
              and embedded platforms. His work centers on translating rigorous
              engineering principles into practical, mission-ready
              technologies built for real operational use.
            </p>

            <p className="mt-5 text-white/80 leading-relaxed">
              A former collegiate football and baseball athlete, Ayden
              approaches leadership and engineering with discipline,
              resilience, and a competitive, execution-driven mindset. He
              founded Vigilux with a clear mission:{" "}
              <strong className="text-white">
                to increase operator safety, reduce cognitive and operational
                burden, and provide operators with a decisive tactical
                advantage
              </strong>{" "}
              through reliable, easy-to-use sensing systems. He oversees
              end-to-end execution, from system architecture and prototyping to
              supplier engagement and customer alignment, ensuring Vigilux
              products are engineered for deployment rather than
              demonstration.
            </p>

            <p className="mt-5 text-white/80 leading-relaxed">
              Ayden’s leadership emphasizes technical rigor, design-to-cost
              discipline, and production credibility, positioning Vigilux to
              deliver sensing solutions that simplify the operator’s job while
              meeting the evolving demands of small-UAS operators, defense
              partners, and national security stakeholders.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
