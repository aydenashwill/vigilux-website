// pages/sidecar-kit.jsx
import Head from "next/head";
import Link from "next/link";
import { getProduct, formatPrice, isBuyable } from "../data/products";
import { H2, LABEL, BODY, RULED, Kicker, PageKicker } from "../components/ui";

const BENEFITS = [
  {
    title: "Keep your holster",
    body: "You already paid for it and broke it in. The kit bolts to its flange and leaves its retention exactly as it was.",
  },
  {
    title: "Carry your reload",
    body: "Your spare mag rides right beside the pistol, on one clip system, in the same spot every day.",
  },
  {
    title: "Hide it better",
    body: "The claw on the far side rolls the grip into your body, so the rig prints less under a t-shirt.",
  },
];

const PARTS = [
  ["Mag carrier", "Perforated shell with the Vigilux V clip. Ride height adjusts by screw set."],
  ["Bridge plate", "Joins carrier to holster along the flange and flexes with your body."],
  ["Claw", "Ridged wedge that drives the grip in for concealment."],
  ["Hardware", "Black #8-32 Chicago screws and posts. Steel on steel, nothing threads into plastic."],
  ["Brad point bit", "5.5 mm, sized to the screw barrel. The center spur won't skate on Kydex."],
  ["Paint marker", "Shows up on black and camo Kydex. Plus a printed install card."],
];

const STEPS = [
  ["Place the guide", "Lay the bridge plate over your holster's flat flange. It doubles as your hole guide."],
  ["Mark five holes", "Dot each of the five holes over the flange with the paint marker."],
  ["Drill", "Back the Kydex with scrap wood and drill each mark slowly with the brad point bit."],
  ["Bolt and set", "Bolt the plate on with blue threadlocker, fit the carrier and claw, then set the mag height you like."],
];

const FINISHES = [
  ["Black", "linear-gradient(135deg,#1a1b1d,#060607)"],
  ["Tan", "linear-gradient(135deg,#c8a875,#9a7c4f)"],
  ["Brown", "linear-gradient(135deg,#6b4a2f,#3f2a1a)"],
];

export default function SidecarKit() {
  const product = getProduct("sidecar-conversion-kit");
  const buyable = product && isBuyable(product);
  const shopHref = "/shop/sidecar-conversion-kit";
  const holster = getProduct("iwb-holster");

  return (
    <>
      <Head>
        <title>Sidecar Conversion Kit | Vigilux</title>
        <meta
          name="description"
          content="Bolt a spare-mag carrier and a concealment claw onto the appendix holster you already own. One rig, gun and reload together."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO */}
        <section className="vx-container pt-12 md:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-4 flex-wrap">
                <PageKicker>Sidecar Conversion Kit</PageKicker>
                <span className="border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/70">
                  {buyable ? formatPrice(product.price) : "Drop 01 · Coming soon"}
                </span>
              </div>
              <h1 className="mt-5 font-heading uppercase leading-[0.95] tracking-[0.02em] text-5xl sm:text-6xl md:text-7xl">
                Don&apos;t buy another <span className="vx-chrome">holster.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/80 leading-relaxed">
                Bolt a spare-mag carrier and a concealment claw onto the appendix
                holster you already own. One rig, gun and reload together,
                without starting over.
              </p>
              <ul className="mt-8 space-y-3 text-white/90">
                {[
                  "Fits most appendix IWB Kydex holsters",
                  "Installs at your kitchen table in one sitting",
                  "Everything you need is in the box, drill bit included",
                ].map((t) => (
                  <li key={t} className="flex items-baseline gap-4">
                    <span className="inline-block w-4 h-0.5 bg-white/60 -translate-y-1 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex gap-4 flex-wrap">
                <Link href={shopHref} className="vx-btn vx-btn-primary">
                  {buyable ? "Buy the kit" : "View in shop"}
                </Link>
                <a
                  href="/docs/sidecar-kit-install-guide.pdf"
                  target="_blank"
                  rel="noopener"
                  className="vx-btn"
                >
                  Install guide (PDF)
                </a>
              </div>
            </div>

            <img
              src="/images/sidecar/photos/kit-03-installed.jpg"
              alt="Holster fitted with the Vigilux Sidecar Conversion Kit: mag carrier, bridge plate, and claw"
              width="1600"
              height="1066"
              className="w-full h-auto"
            />
          </div>

          {/* BENEFITS */}
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className={RULED}>
                <h3 className={LABEL}>{b.title}</h3>
                <p className={BODY}>{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* IN THE BOX */}
        <section className="vx-container pt-24 md:pt-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <figure className="w-full max-w-[520px] justify-self-center">
              <div className="relative">
                <div className="absolute inset-[4%] [background:radial-gradient(closest-side,rgba(210,214,222,0.14),transparent_72%)]" />
                <img
                  src="/images/sidecar/kit-parts.png"
                  alt="Holster drawing with the kit parts shown in white: mag carrier, bridge plate, and claw"
                  width="461"
                  height="466"
                  className="relative w-full h-auto"
                />
              </div>
              <figcaption className="mt-4 text-sm text-white/70 leading-relaxed">
                <b className="text-white">Everything in white comes in the kit</b>,
                along with the hardware, drill bit, and paint marker. The gray
                holster is the one you already own.
              </figcaption>
            </figure>
            <div>
              <Kicker>What&apos;s in the Box</Kicker>
              <h2 className={H2}>Built to Bolt On</h2>
              <ul className="mt-8 border-t border-white/10">
                {PARTS.map(([name, desc]) => (
                  <li
                    key={name}
                    className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-5 py-4 border-b border-white/10 items-baseline"
                  >
                    <b className={`font-normal ${LABEL}`}>{name}</b>
                    <span className="text-white/70">{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FIT */}
        <section className="vx-container pt-24 md:pt-28">
          <div className="border-t border-white/15 pt-10">
            <Kicker>Will It Fit</Kicker>
            <h2 className={H2}>Made for Holsters We Didn&apos;t Make</h2>
            <p className="mt-6 max-w-2xl border-l-2 border-brand pl-5 text-lg text-white/90">
              If your holster has a flat flange outside the gun channel, it can
              take the kit.
            </p>
            <p className="mt-5 max-w-2xl text-white/70 leading-relaxed">
              Same holster, same retention, now carrying a full spare mag high
              and tight beside the slide. Not sure about yours?{" "}
              <Link
                href="/contact?subject=Sidecar%20Kit%20fit%20check"
                className="text-brand hover:underline"
              >
                Send a photo and we&apos;ll tell you.
              </Link>
            </p>
          </div>
        </section>

        {/* INSTALL */}
        <section id="install" className="vx-container pt-24 md:pt-28 scroll-mt-24">
          <Kicker>Install</Kicker>
          <h2 className={H2}>Mark. Drill. Bolt. Carry.</h2>
          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {STEPS.map(([title, body], i) => (
              <li key={title} className={RULED}>
                <div className="font-heading text-sm font-semibold tracking-[0.2em] text-brand">
                  0{i + 1}
                </div>
                <h3 className={`mt-3 ${LABEL}`}>{title}</h3>
                <p className={BODY}>{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <a
              href="/docs/sidecar-kit-install-guide.pdf"
              target="_blank"
              rel="noopener"
              className="vx-btn"
            >
              Read the full install guide (PDF)
            </a>
          </div>
        </section>

        {/* COMPLETE HOLSTER */}
        <section className="vx-container pt-24 md:pt-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="overflow-hidden border border-white/10">
              <img
                src="/images/products/holster/holster-01-front.jpg"
                alt="Complete Vigilux IWB sidecar holster with mag carrier and claw installed"
                width="1600"
                height="1066"
                className="w-full h-auto"
              />
            </div>
            <div>
              <Kicker>Rather Skip the Drill</Kicker>
              <h2 className={H2}>Buy the Complete Holster</h2>
              <p className="mt-3 vx-muted leading-relaxed max-w-xl">
                {holster ? formatPrice(holster.price) + ". " : ""}We build the
                whole rig for your pistol, with the mag carrier and claw already
                installed. Fits for the SIG P365 XL, X-Macro, and Fuse, Glock
                43X, and Glock 19 and 17, with or without a light. Right or
                left hand.
              </p>
              <div className="mt-7 flex gap-4 flex-wrap">
                <Link href="/shop/iwb-holster" className="vx-btn vx-btn-primary">
                  Shop the holster
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* COLORS */}
        <section className="vx-container pt-24 md:pt-28">
          <Kicker>Colors</Kicker>
          <h2 className={H2}>Match Your Gear</h2>
          <p className="mt-3 vx-muted">
            Every part is designed and printed in house. Three colors, no
            upcharge.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-3xl">
            {FINISHES.map(([name, bg]) => (
              <div key={name}>
                <div className="aspect-[3/2] border border-white/10" style={{ background: bg }} />
                <div className={`mt-3 ${LABEL}`}>{name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-28 border-t border-white/10 relative overflow-hidden">
          <div className="absolute left-1/2 top-0 w-[900px] max-w-[140%] aspect-square -translate-x-1/2 -translate-y-[45%] [background:radial-gradient(closest-side,rgba(210,214,222,0.13),transparent_70%)]" />
          <div className="vx-container relative py-24 text-center">
            <div className="flex justify-center"><Kicker>Vigilux · Drop 01</Kicker></div>
            <h2 className="mt-5 font-heading uppercase leading-[0.95] text-5xl md:text-7xl">
              Your holster. <span className="vx-chrome">Upgraded.</span>
            </h2>
            <p className="mt-6 text-white/75">
              {buyable
                ? "The Sidecar Conversion Kit is available now."
                : "The Sidecar Conversion Kit is dropping soon."}
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link href={shopHref} className="vx-btn vx-btn-primary">
                {buyable ? "Buy the kit" : "View in shop"}
              </Link>
              <Link href="/shop" className="vx-btn">
                All gear
              </Link>
            </div>
            <p className="mt-12 mx-auto max-w-2xl text-xs text-white/45 leading-relaxed">
              Fits most appendix IWB Kydex holsters with a flat flange. Drilling
              may void your holster maker&apos;s warranty. Verify fit and
              retention after install.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
