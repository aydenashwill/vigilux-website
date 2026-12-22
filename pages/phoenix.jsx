// pages/phoenix.jsx
import Head from "next/head";
import Link from "next/link";

export default function Phoenix() {
  return (
    <>
      <Head>
        <title>Phoenix Overwatch | Vigilux</title>
        <meta
          name="description"
          content="Phoenix Overwatch is a low-SWaP thermal ISR payload designed for rapid integration, operator-controlled workflows, and validated performance."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO (match About typography + layout) */}
        <section className="relative isolate overflow-hidden bg-black">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
          <div className="lg:order-last">
            <img
              src="/images/phoenix/ground-station.jpg"
              alt="Phoenix Overwatch handheld ground station with touchscreen, side-mounted radio with two antennas, and a red guarded switch"
              className="w-full h-auto"
              width={1800}
              height={1226}
            />
          </div>

          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-white/80">
              Phoenix Overwatch
            </p>

            <h1 className="mt-4 max-w-5xl text-4xl font-semibold tracking-tight sm:text-5xl [text-wrap:balance]">
              Low-SWaP Thermal ISR, Built for Reality
            </h1>

            <p className="mt-5 max-w-3xl lg:max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
              A rugged, under-slung thermal relay payload engineered for rapid UAS
              integration, repeatable demos, and operator-controlled workflows, without
              unnecessary complexity.
            </p>

            {/* Single CTA set (no repeats elsewhere on the page) */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="vx-btn vx-btn-primary">
                Request a Demo
              </Link>
              <Link href="/brief" className="vx-btn">
                Capability Brief
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Design-to-cost
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Validation-driven
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wide text-white/80">
                Operator-controlled
              </span>
            </div>
          </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="vx-container pt-16 sm:pt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Payload-First Design
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Optimized for under-slung mounting on small UAS platforms with minimal
                integration friction.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Operator-Controlled
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                No black boxes. Clear controls, repeatable results, and documented
                performance.
              </p>
            </div>
          </div>
        </section>

        {/* PROTOTYPE HARDWARE */}
        <section className="vx-container pt-16 sm:pt-20">
          <div className="vx-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img
                src="/images/phoenix/system-bench.jpg"
                alt="Phoenix Overwatch handheld ground station with its radio and two antennas, beside the thermal camera air unit on the workbench"
                className="w-full h-auto"
                width={1600}
                height={1201}
                loading="lazy"
              />
              <img
                src="/images/phoenix/air-unit-front.jpg"
                alt="Front of the Phoenix thermal camera air unit: black printed housing with the thermal lens centered and an antenna on each side"
                className="w-full h-auto"
                width={1600}
                height={1201}
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Prototype Hardware
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                The thermal camera pod and handheld ground station on the bench.
                Housings are designed and 3D printed in-house.
              </p>
            </div>
          </div>
        </section>

        {/* AIR UNIT ASSEMBLY */}
        <section className="vx-container pt-16 sm:pt-20">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand" aria-hidden="true" />
            <p className="text-sm tracking-[0.2em] uppercase text-brand">
              Air Unit
            </p>
          </div>
          <h2 className="mt-4 text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]">
            Serviceable by Design
          </h2>
          <p className="mt-3 vx-muted max-w-3xl">
            The housing closes around the camera body in separate printed parts.
            Each one comes off on its own, so a damaged piece gets swapped
            without rebuilding the pod.
          </p>

          <div className="mt-8 vx-card overflow-hidden border-t-2 border-t-brand shadow-vx">
            <video
              className="block w-full h-auto bg-black motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/video/phoenix-assembly-poster.jpg"
              width={1920}
              height={1080}
              aria-label="CAD animation of the Phoenix air unit housing assembling: side cover, gimbal bracket, tilt servo, base plate, and lower housing closing around the camera body"
            >
              <source src="/video/phoenix-assembly.mp4" type="video/mp4" />
            </video>
            <img
              src="/video/phoenix-assembly-poster.jpg"
              alt="CAD view of the assembled Phoenix air unit housing with its gimbal bracket and tilt servo"
              className="hidden w-full h-auto motion-reduce:block"
              width={1920}
              height={1080}
              loading="lazy"
            />

            <div className="grid grid-cols-2 gap-px bg-white/10 border-t border-white/10 md:grid-cols-4">
              {[
                ["01", "Side Cover"],
                ["02", "Gimbal Bracket"],
                ["03", "Tilt Servo"],
                ["04", "Base and Lower Housing"],
              ].map(([num, label]) => (
                <div key={num} className="bg-ink p-5">
                  <div className="font-heading text-sm font-semibold tracking-[0.2em] text-brand">
                    {num}
                  </div>
                  <div className="mt-2 text-sm uppercase tracking-[0.18em] text-white/85">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES (merged from the former Capabilities page) */}
        <section id="capabilities" className="vx-container py-16 sm:py-20 scroll-mt-24">
          <p className="text-sm tracking-[0.2em] uppercase text-white/80">
            Capabilities
          </p>
          <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl [text-wrap:balance]">
            Operator-Controlled Thermal Workflows
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg [text-wrap:pretty]">
            Built for field usability: rugged viewing and recording, practical video
            paths, and validation-first integration. Designed to demonstrate
            measurable performance, not just claim it.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Rugged Ground Workflow
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Viewing and recording optimized for repeatable field demos and operator confidence.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Practical Video Paths
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                CVBS baseline for broad compatibility, with optional IP workflows where required.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Operator-Assisted Overlays
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Clean UI with REC/LINK/BAT/GPS/MODE plus optional supervised tracking overlays.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Integration-First Design
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Standardized interfaces and a repeatable installation approach for small UAS platforms.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Validation Plan
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Measured targets for dropout rate, reacquisition time, bitrate stability, and usability.
              </p>
            </div>

            <div className="vx-card p-6">
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Production Credibility
              </div>
              <p className="mt-3 text-white/75 leading-relaxed">
                Controlled BOM, traveler, per-unit acceptance checklist, and traceability posture.
              </p>
            </div>
          </div>
        </section>

        {/* GROUND STATION SOFTWARE */}
        <section className="vx-container pb-16 sm:pb-20">
          <h2 className="text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]">
            Ground Station Software
          </h2>
          <p className="mt-3 vx-muted max-w-3xl">
            The operator display that runs on the handheld ground station.
          </p>

          <div className="mt-8 vx-card overflow-hidden">
            <img
              src="/images/phoenix/ground-ui.png"
              alt="Phoenix ground station display showing a thermal view with link status, palette scale, and touch buttons for palette, zoom, detail, track, snap, and record"
              className="w-full h-auto"
              loading="lazy"
            />
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                  Live Thermal Display
                </div>
                <p className="mt-3 text-white/75 leading-relaxed">
                  Six color palettes, 1x to 4x digital zoom, and detail enhancement that
                  cleans up and sharpens the upscaled picture. Every control is one tap.
                </p>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                  Hot Spot Tracking and Capture
                </div>
                <p className="mt-3 text-white/75 leading-relaxed">
                  A reticle follows the hottest point in view. Link status and frame rate
                  stay on screen, and photos and video record straight to the ground station.
                </p>
              </div>
            </div>
            <p className="px-6 pb-5 text-xs text-white/50">Screen image simulated.</p>
          </div>
        </section>

        {/* SUPPORTING CTA (no buttons, no duplicates) */}
        <section className="vx-container pb-16 sm:pb-20">
          <div className="vx-card p-8 sm:p-12 relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-black" />

            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight [text-wrap:balance]">
                Ready to evaluate Phoenix Overwatch?
              </h2>
              <p className="mt-3 text-white/80 max-w-3xl lg:max-w-4xl leading-relaxed [text-wrap:pretty]">
                Review integration details, validation approach, and measured performance
                targets through the demo request or capability brief above.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
