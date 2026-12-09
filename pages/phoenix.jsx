// pages/phoenix.jsx
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Phoenix() {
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
        <title>Phoenix Overwatch | Vigilux</title>
        <meta
          name="description"
          content="Phoenix Overwatch is a low-SWaP thermal ISR payload designed for rapid integration, operator-controlled workflows, and validated performance."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO (match About typography + layout) */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            {!reduceMotion ? (
              <video
                className="h-full w-full object-cover object-center brightness-[0.95]"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/video/phoenix-hero-poster.jpg"
              >
                <source src="/video/phoenix-hero.webm" type="video/webm" />
                <source src="/video/phoenix-hero.mp4" type="video/mp4" />
              </video>
            ) : (
              <img
                src="/video/phoenix-hero-poster.jpg"
                alt="Phoenix Overwatch operator and UAS payload"
                className="h-full w-full object-cover object-center brightness-[0.95]"
              />
            )}

            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/70" />
            <div className="absolute inset-0 [background:radial-gradient(60%_45%_at_50%_25%,rgba(255,255,255,0.08),transparent_60%)]" />
          </div>

          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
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
            <img
              src="/images/phoenix/prototype-bench.jpg"
              alt="Phoenix prototype thermal camera pod beside the handheld ground station on the workbench"
              className="w-full h-auto"
              loading="lazy"
            />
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

        {/* GROUND STATION SOFTWARE (real captures, replaces the AI concept images) */}
        <section className="vx-container pb-16 sm:pb-20">
          <h2 className="text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]">
            Ground Station Software
          </h2>
          <p className="mt-3 vx-muted max-w-3xl">
            The operator display that runs on the handheld ground station. These are
            real captures from the software, showing footage from our own thermal camera.
          </p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="vx-card overflow-hidden">
              <img
                src="/images/phoenix/ground-ironbow.png"
                alt="Phoenix ground station display showing a live thermal picture in the Ironbow palette with touch buttons"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="p-6">
                <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                  Live Thermal Display
                </div>
                <p className="mt-3 text-white/75 leading-relaxed">
                  Six color palettes, 1x to 4x digital zoom, and detail enhancement that
                  cleans up and sharpens the upscaled picture. Every control is one tap.
                </p>
              </div>
            </div>

            <div className="vx-card overflow-hidden">
              <img
                src="/images/phoenix/ground-white-hot.png"
                alt="Phoenix ground station display in the White Hot palette with the hot spot reticle and link status"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="p-6">
                <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                  Hot Spot Tracking and Capture
                </div>
                <p className="mt-3 text-white/75 leading-relaxed">
                  A reticle follows the hottest point in view. Link status and frame rate
                  stay on screen, and photos and video record straight to the ground station.
                </p>
              </div>
            </div>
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
