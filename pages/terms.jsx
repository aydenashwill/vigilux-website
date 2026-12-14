// pages/terms.jsx
import Head from "next/head";
import Link from "next/link";
import { TERMS_VERSION } from "../data/terms";

const EMAIL = "aydenashwill@vigilux.co";

const SECTIONS = [
  {
    title: "1. Agreement",
    body: [
      "These Terms of Sale apply to every order placed with Vigilux Systems LLC (\"Vigilux\", \"we\", \"us\"), whether through vigilux.co, a payment link we send you, or any other way we take your order.",
      "By checking the agreement box at checkout or by paying for an order, you confirm that you have read these terms, understand them, and agree to them. If you do not agree, do not place an order.",
    ],
  },
  {
    title: "2. Who can buy",
    body: [
      "You must be at least 21 years old and legally allowed to own and carry the firearm you intend to use with our products. By ordering, you confirm that you are.",
      "You are responsible for knowing and following every federal, state, and local law that applies to owning, carrying, and transporting a firearm where you live and travel.",
    ],
  },
  {
    title: "3. Firearm safety warning",
    body: [
      "Firearms are dangerous. Improper handling, holstering, drawing, or carrying of a firearm can cause serious injury or death to you or others.",
      "Always confirm your firearm is unloaded before test fitting a holster or magazine carrier, adjusting retention, or installing or removing any hardware.",
      "Keep your finger off the trigger and outside the trigger guard whenever you holster or draw. Make sure clothing, drawstrings, and any other object are clear of the holster before holstering.",
      "Our products are accessories. They are not a safety device and do not replace safe gun handling, training, or your own judgment.",
    ],
  },
  {
    title: "4. Your responsibilities before and during use",
    body: [
      "Verify fit and retention with your own unloaded firearm, weapon light, and optic before you carry. Small differences between firearms, lights, optics, and aftermarket parts can change how a holster fits.",
      "Adjust retention hardware until the firearm is held securely and still draws cleanly, then re-check it regularly. Screws can loosen with use.",
      "Inspect the product before each use. Stop using it immediately and contact us if you see cracks, warping, loose or missing hardware, or any change in how it holds your firearm or magazine.",
      "Do not leave the product in high heat, such as on a vehicle dashboard, and do not modify it in any way we have not described in our instructions.",
      "Use the product only with the firearm, light, optic, and magazine it was built for.",
    ],
  },
  {
    title: "5. Made to order products",
    body: [
      "Our holsters, magazine carriers, and kits are built to order for the setup you select or describe. You are responsible for giving us accurate information about your firearm, light, optic, hand, and options.",
      "Lead times we quote are estimates, not guarantees.",
      "The Sidecar Conversion Kit requires drilling your existing holster. Drilling may void that holster maker's warranty and is done at your own risk. Verify fit and retention after installation.",
    ],
  },
  {
    title: "6. Problems with your order",
    body: [
      "If your product arrives damaged, does not fit the setup you ordered it for, or develops a defect in materials or workmanship under normal use, contact us with your order details and photos. We will repair or replace it at our option.",
      "Because products are built to order, we do not accept returns or give refunds for a change of mind, for a different firearm or accessory than the one ordered, or for damage caused by misuse, modification, heat, or normal wear.",
    ],
  },
  {
    title: "7. Warranty disclaimer",
    caps: true,
    body: [
      "EXCEPT FOR THE REPAIR OR REPLACEMENT COMMITMENT IN SECTION 6, OUR PRODUCTS ARE SOLD \"AS IS\". TO THE FULLEST EXTENT THE LAW ALLOWS, VIGILUX DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.",
    ],
  },
  {
    title: "8. Assumption of risk",
    caps: true,
    body: [
      "YOU UNDERSTAND THAT CARRYING AND HANDLING A FIREARM INVOLVES RISK OF SERIOUS INJURY, DEATH, AND PROPERTY DAMAGE. YOU VOLUNTARILY ASSUME ALL RISKS THAT COME FROM YOUR USE OF OUR PRODUCTS, INCLUDING RISKS FROM HOLSTERING, DRAWING, CARRYING, STORING, AND TRAINING WITH A FIREARM.",
    ],
  },
  {
    title: "9. Limitation of liability",
    caps: true,
    body: [
      "TO THE FULLEST EXTENT THE LAW ALLOWS, VIGILUX SYSTEMS LLC AND ITS OWNER WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, OR FOR ANY INJURY, DEATH, OR PROPERTY DAMAGE ARISING FROM MISUSE, NEGLIGENT HANDLING OF A FIREARM, UNAUTHORIZED MODIFICATION, OR FAILURE TO FOLLOW THESE TERMS AND OUR INSTRUCTIONS.",
      "OUR TOTAL LIABILITY FOR ANY CLAIM RELATED TO A PRODUCT WILL NOT EXCEED THE AMOUNT YOU PAID FOR THAT PRODUCT.",
      "Some states do not allow certain limits on warranties or liability, so some of these limits may not apply to you. Nothing in these terms limits liability that cannot legally be limited.",
    ],
  },
  {
    title: "10. Indemnification",
    body: [
      "You agree to defend and hold harmless Vigilux Systems LLC and its owner from claims, damages, and costs, including reasonable attorney fees, that arise from your misuse of a product, your violation of these terms, or your violation of any law.",
    ],
  },
  {
    title: "11. Payment and shipping",
    body: [
      "Payments are processed by Stripe. Prices are in US dollars. We ship within the United States.",
      "Risk of loss passes to you when the carrier accepts the package. Contact us right away if a package arrives damaged or does not arrive.",
    ],
  },
  {
    title: "12. Resolving problems",
    body: [
      "If you have any problem with an order or a product, contact us first at aydenashwill@vigilux.co and give us 30 days to make it right before taking any other action. Most issues are solved with a repair or a replacement.",
    ],
  },
  {
    title: "13. Governing law",
    body: [
      "These terms are governed by the laws of the State of Mississippi. Any dispute will be brought in the state or federal courts located in Mississippi.",
      "If any part of these terms is found unenforceable, the rest stays in effect.",
    ],
  },
];

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms of Sale | Vigilux</title>
        <meta
          name="description"
          content="Terms of Sale, safety warnings, and limits of liability for products sold by Vigilux Systems LLC."
        />
      </Head>

      <main className="bg-black text-white">
        <section className="vx-container py-16 sm:py-20 max-w-3xl">
          <p className="vx-hero-kicker">Vigilux Systems LLC</p>
          <h1 className="mt-4 font-heading uppercase tracking-[0.10em] text-4xl md:text-5xl">
            Terms of Sale
          </h1>
          <p className="mt-4 text-sm text-white/55">
            Effective December 14, 2026. Version {TERMS_VERSION}.
          </p>

          <p className="mt-8 text-white/80 leading-relaxed max-w-3xl">
            Read these terms before you order. They include firearm safety
            warnings, your responsibilities as the buyer, and limits on our
            liability. You must agree to them to complete a purchase.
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
                      <span className={s.caps ? "text-white/90 text-sm" : ""}>{line}</span>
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
                Questions about these terms or an order:{" "}
                <a className="text-brand hover:underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
              <p className="mt-4 text-white/55 text-sm">
                If these terms change, the new version will be posted here with
                a new effective date. The version in effect when you order is
                the one that applies to that order. See also our{" "}
                <Link href="/privacy" className="underline hover:text-white">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
