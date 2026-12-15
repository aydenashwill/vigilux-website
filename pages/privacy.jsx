// pages/privacy.jsx
import Head from "next/head";

const EMAIL = "aydenashwill@vigilux.co";

const SECTIONS = [
  {
    title: "What we collect",
    body: [
      "When you place an order: your name, email, phone number, shipping address, and the options you chose for your product.",
      "When you email us: your email address and whatever you include in the message, such as a photo of your holster.",
      "When you leave a review: your name, the email you ordered with, your rating, and what you wrote. Reviews we post show your first name and last initial only. Your email is never shown.",
      "We do not collect or store your card number. Payments are processed by Stripe, and your card details go directly to them.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "To build, ship, and support your order.",
      "To answer questions you send us.",
      "To keep the business records the law requires.",
      "We do not sell your information, and we do not share it for advertising.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "Stripe, to process your payment and send your receipt.",
      "The shipping carrier, to deliver your order.",
      "Our website host, which serves this site and keeps standard server logs.",
      "Authorities, only when the law requires it.",
    ],
  },
  {
    title: "Cookies and tracking",
    body: [
      "This site does not use advertising or tracking cookies. Stripe may set cookies on its checkout page to process your payment and prevent fraud.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "Email us to ask what information we hold about you, to correct it, or to have it deleted. We will keep only what we are legally required to keep, such as order and tax records.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Vigilux</title>
        <meta
          name="description"
          content="How Vigilux Systems LLC collects, uses, and protects your information."
        />
      </Head>

      <main className="bg-black text-white">
        <section className="vx-container py-16 sm:py-20 max-w-3xl">
          <p className="vx-hero-kicker">Vigilux Systems LLC</p>
          <h1 className="mt-4 font-heading uppercase tracking-[0.10em] text-4xl md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-white/55">Effective December 15, 2026</p>

          <p className="mt-8 text-white/80 leading-relaxed max-w-3xl">
            This policy covers vigilux.co and orders placed through it. It
            explains what information Vigilux Systems LLC collects, why, and
            who sees it.
          </p>

          <div className="mt-10 space-y-10 max-w-3xl">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="font-heading uppercase tracking-[0.10em] text-xl">
                  {s.title}
                </h2>
                <ul className="mt-4 space-y-3 text-white/75 leading-relaxed">
                  {s.body.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="font-heading uppercase tracking-[0.10em] text-xl">
                Contact
              </h2>
              <p className="mt-4 text-white/75 leading-relaxed">
                Questions about this policy or your information:{" "}
                <a className="text-brand hover:underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
              <p className="mt-4 text-white/55 text-sm">
                If this policy changes, the new version will be posted here
                with a new effective date.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
