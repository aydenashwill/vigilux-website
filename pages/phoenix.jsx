// pages/phoenix.jsx
import Head from "next/head";
import Link from "next/link";

import { H1, H2, LABEL, BODY, RULED, Kicker, PageKicker } from "../components/ui";
import ThermalPalettes from "../components/ThermalPalettes";

const STEPS = [
  [
    "01",
    "Mount It",
    "The air unit attaches to the airframe as one self-contained pod. Nothing plugs into the drone.",
  ],
  [
    "02",
    "Its Own Link",
    "Thermal video travels on the Phoenix radio link, separate from the DJI link, so the drone's own control and video are left alone.",
  ],
  [
    "03",
    "Watch and Record",
    "The picture comes up on the handheld. Change palettes, zoom, track the hottest spot, and save photos and video.",
  ],
];

export default function Phoenix() {
  return (
    <>
      <Head>
        <title>Phoenix Overwatch | Thermal for the DJI Drone You Already Own | Vigilux</title>
        <meta
          name="description"
          content="Phoenix Overwatch is a self-contained thermal camera payload and handheld viewer that adds thermal to DJI drones that shipped without it."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-black">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
            <div className="lg:order-last">
              <img
                src="/images/phoenix/handheld-angle.jpg"
                alt="Phoenix Overwatch handheld viewer on the workbench: touchscreen in a black printed case with the radio and two antennas mounted on the right side"
                className="w-full h-auto"
                width={1800}
                height={1352}
              />
            </div>

            <div>
              <PageKicker>Phoenix Overwatch</PageKicker>

              <h1 className={H1}>
                Add Thermal to the DJI Drone You Already Own
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
                Phoenix is a thermal camera payload and handheld viewer for DJI
                drones that shipped without thermal. It rides along as its own
                self-contained system and never touches the drone&apos;s controls.
              </p>

              <div className="mt-10">
                <Link href="/contact" className="vx-btn vx-btn-primary">
                  Ask About Availability
                </Link>
              </div>

              <p className="mt-6 text-sm text-white/60">
                Prototype in development. Designed and built in Southaven, Mississippi.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="vx-container pt-16 sm:pt-20">
          <Kicker>The System</Kicker>
          <h2 className={H2}>What You Get</h2>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure>
              <img
                src="/images/phoenix/air-unit-cad.jpg"
                alt="CAD view of the Phoenix air unit: camera housing with the thermal lens on the front face, hung from its tilt bracket"
                className="w-full h-auto"
                width={1600}
                height={1200}
                loading="lazy"
              />
              <figcaption className="mt-4">
                <div className={LABEL}>Air Unit</div>
                <p className={BODY}>
                  The pod that flies. Thermal camera on a single-axis tilt
                  gimbal, with its own radio and battery inside.
                </p>
              </figcaption>
            </figure>

            <figure>
              <img
                src="/images/phoenix/handheld-front.jpg"
                alt="Front of the Phoenix handheld viewer with the Guardian interface on its touchscreen, radio and two antennas on the right, and a red guarded power switch on the left"
                className="w-full h-auto"
                width={1800}
                height={1352}
                loading="lazy"
              />
              <figcaption className="mt-4">
                <div className={LABEL}>Handheld Viewer</div>
                <p className={BODY}>
                  The screen in your hands. A touchscreen with its own radio
                  that shows and records the thermal picture. No phone needed.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>How It Works</Kicker>
          <h2 className={H2}>A Separate System That Rides Along</h2>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {STEPS.map(([num, title, body]) => (
              <div key={num} className={RULED}>
                <div className="font-heading text-sm font-semibold tracking-[0.2em] text-brand">
                  {num}
                </div>
                <div className={`mt-3 ${LABEL}`}>{title}</div>
                <p className={BODY}>{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AIR UNIT ASSEMBLY */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Air Unit</Kicker>
          <h2 className={H2}>Serviceable by Design</h2>
          <p className="mt-3 vx-muted max-w-3xl">
            The housing closes around the camera body in separate printed parts.
            Each one comes off on its own, so a damaged piece gets swapped
            without rebuilding the pod.
          </p>

          <div className="mt-8 overflow-hidden border border-white/10">
            <video
              className="block w-full h-auto bg-black motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/video/phoenix-air-assembly-poster.jpg"
              width={1600}
              height={900}
              aria-label="CAD animation of the Phoenix air unit: the housing opens into its separate parts and internal components, then closes back up into the assembled pod"
            >
              <source src="/video/phoenix-air-assembly.mp4" type="video/mp4" />
            </video>
            <img
              src="/video/phoenix-air-assembly-poster.jpg"
              alt="CAD view of the assembled Phoenix air unit with the camera lens on the front face"
              className="hidden w-full h-auto motion-reduce:block"
              width={1600}
              height={900}
              loading="lazy"
            />
          </div>
        </section>

        {/* HANDHELD ASSEMBLY */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Handheld Viewer</Kicker>
          <h2 className={H2}>Inside the Handheld</h2>
          <p className="mt-3 vx-muted max-w-3xl">
            The touchscreen and the computer that runs it sit in one printed
            case, closed with screws so it can be opened and serviced.
          </p>

          <div className="mt-8 overflow-hidden border border-white/10">
            <video
              className="block w-full h-auto bg-black motion-reduce:hidden"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/video/phoenix-handheld-assembly-poster.jpg"
              width={1600}
              height={900}
              aria-label="CAD animation of the Phoenix handheld viewer assembling: computer board, touchscreen, top cover, rear bracket, screws, and a module sliding into the side of the case"
            >
              <source src="/video/phoenix-handheld-assembly.mp4" type="video/mp4" />
            </video>
            <img
              src="/video/phoenix-handheld-assembly-poster.jpg"
              alt="CAD view of the assembled Phoenix handheld viewer with its touchscreen and side module"
              className="hidden w-full h-auto motion-reduce:block"
              width={1600}
              height={900}
              loading="lazy"
            />
          </div>
        </section>

        {/* HANDHELD SOFTWARE */}
        <section className="vx-container pt-16 sm:pt-24">
          <Kicker>Software</Kicker>
          <h2 className={H2}>What You See on the Screen</h2>

          <p className="mt-3 vx-muted max-w-3xl">
            Real captures from the handheld, taken at night. Tap a palette to
            see the same scene the way each one shows it.
          </p>

          <div className="mt-8">
            <ThermalPalettes />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure>
              <img
                src="/images/phoenix/thermal/track.jpg"
                alt="Phoenix handheld capture in Black Hot with the orange tracking reticle locked on a person waving in a driveway"
                className="w-full h-auto border border-white/10"
                width={1440}
                height={1080}
                loading="lazy"
              />
              <figcaption className="mt-4">
                <div className={LABEL}>Hot Spot Tracking</div>
                <p className={BODY}>
                  A reticle follows the hottest point in view. Here it holds on a
                  person in Black Hot, where heat shows dark.
                </p>
              </figcaption>
            </figure>

            <figure>
              <img
                src="/images/phoenix/thermal/zoom-2x.jpg"
                alt="Phoenix handheld capture at 2x digital zoom in Black Hot, the tracking reticle on a person standing in front of a house"
                className="w-full h-auto border border-white/10"
                width={1440}
                height={1080}
                loading="lazy"
              />
              <figcaption className="mt-4">
                <div className={LABEL}>Zoom and Detail</div>
                <p className={BODY}>
                  1x to 4x digital zoom, shown here at 2x, with detail enhancement
                  that cleans up and sharpens the upscaled picture.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure>
              <div className="overflow-hidden border border-white/10">
                <video
                  className="block w-full h-auto bg-black"
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/video/phoenix-truck-run-poster.jpg"
                  width={960}
                  height={720}
                  aria-label="Thermal recording from the Phoenix handheld with the pod riding on a truck: the camera tilts up from the cab to the street, then the picture switches through White Hot, Black Hot, NVG and Hot Spot while driving past houses"
                >
                  <source src="/video/phoenix-truck-run.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-4">
                <div className={LABEL}>Tilt and Palettes on the Move</div>
                <p className={BODY}>
                  Recorded on the handheld with the pod riding on a truck. The
                  camera tilts from the touchscreen and the palette changes on
                  the fly.
                </p>
              </figcaption>
            </figure>

            <figure>
              <div className="overflow-hidden border border-white/10">
                <video
                  className="block w-full h-auto bg-black"
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="/video/phoenix-thermal-clip-poster.jpg"
                  width={640}
                  height={480}
                  aria-label="Unedited Black Hot thermal recording from the Phoenix handheld: a person walks across a driveway in front of a house at night"
                >
                  <source src="/video/phoenix-thermal-clip.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-4">
                <div className={LABEL}>Recorded on the Handheld</div>
                <p className={BODY}>
                  An unedited clip saved straight from the handheld. Photos and
                  video record with one tap.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* COMPATIBILITY + CLOSE */}
        <section className="vx-container py-16 sm:py-24">
          <div className="border-t border-white/15 pt-10">
            <Kicker>Compatibility</Kicker>
            <h2 className={H2}>Built for DJI Drones Without Thermal</h2>
            <p className="mt-3 vx-muted max-w-3xl">
              First mounts in development for the Mavic 2 Pro, Mavic 3 and Air 3.
              Flying something else? Tell us what you have.
            </p>

            <div className="mt-8">
              <Link href="/contact" className="vx-btn vx-btn-primary">
                Ask About Availability
              </Link>
            </div>

            <p className="mt-10 text-xs text-white/40">
              DJI, Mavic and Air are trademarks of SZ DJI Technology Co., Ltd.
              Vigilux is not affiliated with or endorsed by DJI.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
