// pages/contact.jsx
import Head from "next/head";
import { useRouter } from "next/router";
import { H1, H2, LABEL, BODY, RULED, Kicker, PageKicker } from "../components/ui";

const EMAIL_PRESIDENT = "aydenashwill@vigilux.co";

const FIT_CHECK_BODY = [
  "Holster manufacturer: ",
  "Holster model: ",
  "",
  "(Attach a photo of your holster)",
].join("\n");

function Bullet({ children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-brand" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function Contact() {
  const router = useRouter();
  // Links from the EDC and shop pages arrive with ?subject=..., so lead with the holster info for them.
  const subject = typeof router.query.subject === "string" ? router.query.subject : "";
  const fromEdc = Boolean(subject);
  const edcSubject = subject ? `Vigilux ${subject}` : "Vigilux Holster Fit Check";

  return (
    <>
      <Head>
        <title>Contact | Vigilux</title>
        <meta
          name="description"
          content="Contact Vigilux for holster fit checks, EDC orders, technical evaluation, demo coordination, and procurement inquiries."
        />
      </Head>

      <main className="bg-black text-white">
        {/* HERO (match About system) */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            {/* Hero image. Already dark, so the overlays are light: just enough to keep the text readable. */}
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/images/contact-hero.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

            {/* Fallback gradient base (keeps it looking good even without an image) */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black/90 to-black" />
          </div>

          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <PageKicker>Contact</PageKicker>

            <h1 className={H1}>Contact Vigilux</h1>

            <p className="mt-5 max-w-3xl lg:max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
              For engineering and technical evaluation discussions, contact the President directly.
              For demo coordination, partnerships, and procurement-related inquiries, use the
              general contact route below. For a holster fit check or an EDC order question,
              use the holster route.
            </p>
          </div>
        </section>

        {/* CONTACT ROUTING */}
        <section className="vx-container py-16 sm:py-20">
          <Kicker>Reach Us</Kicker>
          <h2 className={H2}>Pick the Right Route</h2>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* HOLSTER / EDC */}
            <article
              className={[
                "border-t pt-5",
                fromEdc ? "order-first border-brand" : "order-last border-white/15",
              ].join(" ")}
            >
              <div className={LABEL}>Holster Fit Check &amp; EDC Orders</div>

              <p className={BODY}>
                Not sure the Sidecar Conversion Kit fits your holster, or have a question about an order? Send a photo.
              </p>

              <a
                className="mt-4 inline-block text-brand hover:underline break-all"
                href={`mailto:${EMAIL_PRESIDENT}?subject=${encodeURIComponent(
                  edcSubject
                )}&body=${encodeURIComponent(FIT_CHECK_BODY)}`}
              >
                {EMAIL_PRESIDENT}
              </a>
            </article>

            {/* TECH DISCUSSION */}
            <article className={RULED}>
              <div className={LABEL}>Technical Evaluation</div>

              <p className={BODY}>
                System architecture, integration constraints, validation approach, and technical alignment.
              </p>

              <a
                className="mt-4 inline-block text-brand hover:underline break-all"
                href={`mailto:${EMAIL_PRESIDENT}?subject=${encodeURIComponent(
                  "Vigilux Technical Evaluation"
                )}`}
              >
                {EMAIL_PRESIDENT}
              </a>
            </article>

            {/* DEMO / PROCUREMENT */}
            <article className={RULED}>
              <div className={LABEL}>Demos, Partnerships &amp; Procurement</div>

              <p className={BODY}>
                Demo scheduling, partnerships, procurement inquiries, and general contact.
              </p>

              <a
                className="mt-4 inline-block text-brand hover:underline break-all"
                href={`mailto:${EMAIL_PRESIDENT}?subject=${encodeURIComponent(
                  "Vigilux Demos / Partnerships / Procurement"
                )}`}
              >
                {EMAIL_PRESIDENT}
              </a>
            </article>
          </div>
        </section>

        {/* WHAT TO INCLUDE: one block per kind of inquiry */}
        <section className="vx-container pb-16 sm:pb-24">
          <Kicker>Before You Write</Kicker>
          <h2 className={H2}>What to Include</h2>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            <div
              className={[
                "border-t pt-5",
                fromEdc ? "order-first border-brand" : "order-last border-white/15",
              ].join(" ")}
            >
              <div className={LABEL}>Holster fit check</div>
              <ul className="mt-4 space-y-3 text-white/70">
                <Bullet>A photo of your current holster</Bullet>
                <Bullet>Holster manufacturer</Bullet>
                <Bullet>Holster model</Bullet>
              </ul>
            </div>

            <div className={RULED}>
              <div className={LABEL}>Phoenix and thermal inquiries</div>
              <ul className="mt-4 space-y-3 text-white/70">
                <Bullet>The drone you fly (make and model)</Bullet>
                <Bullet>What you want to use thermal for</Bullet>
                <Bullet>Your timeline</Bullet>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
