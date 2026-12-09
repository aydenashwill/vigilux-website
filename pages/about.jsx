// pages/about.jsx
import Head from "next/head";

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

        <section>
          <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
            <h1 className="sr-only">The Light That Never Sleeps</h1>

            <p className="text-sm tracking-[0.2em] uppercase text-white/80">
              About Vigilux
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Vigilux builds mission-ready sensing systems engineered for
              reliability, scalability, and operational credibility.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Defense &amp; Dual-Use
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Low-SWaP Payloads
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Scalable Manufacturing
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Operational Reliability
              </span>
            </div>
          </div>
        </section>

        {/* MISSION / ABOUT */}
        <section className="mx-auto max-w-6xl px-6 py-14 sm:py-18">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Built for real-world deployment.
              </h2>

              <p className="mt-5 text-white/80 leading-relaxed">
                Vigilux exists to close the gap between high-cost legacy ISR
                systems and what operators actually need: reliable sensing,
                practical integration, and scalable production that can support
                fielding—not just demonstrations.
              </p>

              <p className="mt-5 text-white/80 leading-relaxed">
                Vigilux focuses on disciplined engineering, design-to-cost execution,
                and measurable performance. The goal is systems that hold up under
                operational constraints and remain credible to defense buyers,
                partners, and national security stakeholders.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h3 className="text-lg font-semibold">What we prioritize</h3>
                <ul className="mt-4 space-y-3 text-white/80">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
                    <span>Operational reliability and repeatable performance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
                    <span>Low-friction integration for small UAS platforms</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
                    <span>Design-to-cost discipline with scalable manufacturing</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
                    <span>Security posture that can mature with customers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* WORKSHOP */}
        <section className="mx-auto max-w-6xl px-6 pb-14 sm:pb-18">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <img
              src="/images/about/workshop-bench.jpg"
              alt="The Vigilux workbench, with printed parts bins on the wall and a prototype in the foreground"
              className="w-full h-auto"
              loading="lazy"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Where it gets built.
              </h2>
              <p className="mt-4 max-w-3xl text-white/80 leading-relaxed">
                Every Vigilux product is designed, printed, and assembled in-house,
                on this bench. Prototypes get built, tested, and rebuilt here before
                anything ships.
              </p>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="mx-auto max-w-6xl px-6 pb-16 sm:pb-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Leadership
              </h2>
              <p className="mt-2 max-w-3xl text-white/75 leading-relaxed">
                Vigilux is led by Ayden Ashwill, focused on disciplined execution,
                technical rigor, and operational credibility.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-1">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h3 className="text-xl font-semibold">Ayden Ashwill</h3>
              <p className="mt-1 text-sm text-white/70">President &amp; Founder</p>

              <p className="mt-4 text-white/85 leading-relaxed">
                Ayden Ashwill is the President and Founder of Vigilux, where he
                leads company strategy, product direction, and system-level
                engineering. He brings a background in mechanical engineering
                with direct exposure to aircraft engineering, combined with
                hands-on experience across unmanned systems, sensing payloads,
                and embedded platforms. His work centers on translating rigorous
                engineering principles into practical, mission-ready
                technologies built for real operational use.
              </p>

              <p className="mt-4 text-white/85 leading-relaxed">
                A former collegiate football and baseball athlete, Ayden
                approaches leadership and engineering with discipline,
                resilience, and a competitive, execution-driven mindset. He
                founded Vigilux with a clear mission:{" "}
                <strong>
                  to increase operator safety, reduce cognitive and operational
                  burden, and provide operators with a decisive tactical
                  advantage
                </strong>{" "}
                through reliable, easy-to-use sensing systems. He oversees
                end-to-end execution—from system architecture and prototyping to
                supplier engagement and customer alignment—ensuring Vigilux
                products are engineered for deployment rather than
                demonstration.
              </p>

              <p className="mt-4 text-white/85 leading-relaxed">
                Ayden’s leadership emphasizes technical rigor, design-to-cost
                discipline, and production credibility, positioning Vigilux to
                deliver sensing solutions that simplify the operator’s job while
                meeting the evolving demands of small-UAS operators, defense
                partners, and national security stakeholders.
              </p>
            </article>
          </div>
        </section>

        {/* FOOTER STRIP */}
        <section className="border-t border-white/10 bg-black">
          <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-white/60">
            © {new Date().getFullYear()} Vigilux Systems LLC. All rights reserved.
          </div>
        </section>
      </main>
    </>
  );
}
