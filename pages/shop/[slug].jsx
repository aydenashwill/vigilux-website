// pages/shop/[slug].jsx
import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { ProductImage } from "../../components/ProductCard";
import {
  products,
  getProduct,
  formatPrice,
  isBuyable,
  isLightImage,
  isCoverImage,
  isPhotoImage,
  SHIPPING,
} from "../../data/products";
import { TERMS_PATH } from "../../data/terms";
import Reviews from "../../components/Reviews";
import { getPublicReviews } from "../../lib/reviews";

const CONTACT_EMAIL = "aydenashwill@vigilux.co";
const fieldClass =
  "mt-2 w-full bg-black border border-white/20 px-4 py-3 text-white placeholder-white/30 focus:border-brand focus:outline-none";

export function getStaticPaths() {
  return {
    paths: products.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const reviews = await getPublicReviews(params.slug);
  // Rebuilt at most every 5 minutes, and right away when a review is approved.
  return { props: { product: getProduct(params.slug), reviews }, revalidate: 300 };
}

export default function ProductPage({ product, reviews }) {
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(product.options.map((o) => [o.name, o.values[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const buyable = isBuyable(product);
  const [tab, setTab] = useState("standard");
  const [custom, setCustom] = useState({ pistol: "", light: "", optic: "", hand: "Right", color: "Black", notes: "" });
  const showCustom = Boolean(product.customBuild) && tab === "custom";
  const customReady = custom.pistol.trim().length > 1;
  const customMailto =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Vigilux Custom Holster Request")}` +
    `&body=${encodeURIComponent(
      [
        "Custom holster request",
        "",
        `Pistol make and model: ${custom.pistol}`,
        `Weapon light: ${custom.light || "None"}`,
        `Optic: ${custom.optic || "None"}`,
        `Hand: ${custom.hand}`,
        `Color: ${custom.color}`,
        `Notes: ${custom.notes || "None"}`,
      ].join("\n")
    )}`;

  async function checkout() {
    if (!agreed) {
      setError("Check the box to agree to the Terms of Sale before you buy.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: product.slug, options: selected, quantity, acceptedTerms: agreed }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  const images = product.images || [];

  return (
    <>
      <Head>
        <title>{`${product.name} | Vigilux`}</title>
        <meta name="description" content={product.tagline} />
      </Head>

      <main className="bg-black text-white">
        <section className="vx-container pt-10 pb-24">
          <Link href="/shop" className="text-sm text-white/60 hover:text-white">
            &larr; Back to shop
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* IMAGES */}
            <div>
              <div className="vx-card overflow-hidden aspect-square">
                {images.length > 0 ? (
                  <img
                    src={images[activeImage]}
                    alt={product.name}
                    className={[
                      "w-full h-full",
                      isCoverImage(images[activeImage])
                        ? "object-cover"
                        : isPhotoImage(images[activeImage])
                        ? "object-contain bg-[#0b0b0b]"
                        : "object-contain p-6",
                      isLightImage(images[activeImage]) ? "bg-white" : "",
                    ].join(" ")}
                  />
                ) : (
                  <ProductImage product={product} />
                )}
              </div>
              {product.imageCaptions?.[images[activeImage]] && (
                <p className="mt-2 text-xs text-white/60">
                  {product.imageCaptions[images[activeImage]]}
                </p>
              )}
              {images.length > 1 && (
                <div className={`mt-3 grid gap-3 ${images.length > 5 ? "grid-cols-6" : "grid-cols-5"}`}>
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={[
                        "aspect-square overflow-hidden border",
                        i === activeImage ? "border-brand" : "border-white/10",
                      ].join(" ")}
                    >
                      <img
                        src={src}
                        alt=""
                        style={{ objectPosition: product.imageFocus?.[src] }}
                        className={[
                          "w-full h-full",
                          isCoverImage(src) || isPhotoImage(src) ? "object-cover" : "object-contain p-1",
                          isLightImage(src) ? "bg-white" : "",
                        ].join(" ")}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* DETAILS */}
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-brand">
                {product.category}
              </div>
              <h1 className="mt-2 font-heading uppercase tracking-[0.10em] text-3xl md:text-4xl">
                {product.name}
              </h1>
              <div className="mt-4 text-2xl">
                {product.status === "sold-out" ? "Sold out" : formatPrice(product.price)}
              </div>

              <p className="mt-6 text-white/80 leading-relaxed">
                {product.description}
              </p>

              {product.learnMore && (
                <Link
                  href={product.learnMore}
                  className="mt-3 inline-block text-brand hover:underline"
                >
                  Full details and install walkthrough &rarr;
                </Link>
              )}

              {product.guide && (
                <a
                  href={product.guide}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 block text-brand hover:underline"
                >
                  Read the install guide before you buy (PDF) &rarr;
                </a>
              )}

              <ul className="mt-5 space-y-2 text-white/75">
                {product.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="text-brand">+</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {product.customBuild && (
                <div className="mt-8 grid grid-cols-2 border border-white/15">
                  {[
                    ["standard", "Standard fits"],
                    ["custom", "Custom build"],
                  ].map(([key, text]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      className={[
                        "py-3 text-sm uppercase tracking-[0.16em] transition",
                        tab === key ? "bg-white text-black font-bold" : "text-white/70 hover:text-white",
                      ].join(" ")}
                    >
                      {text}
                    </button>
                  ))}
                </div>
              )}

              {showCustom ? (
                <div className="mt-6 space-y-4">
                  <p className="text-white/75 leading-relaxed">
                    Don&apos;t see your setup? Tell us what you carry. We will
                    reply with whether we can build it, the price, and the lead
                    time. Nothing is charged until you approve.
                  </p>
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      Pistol make and model
                    </span>
                    <input
                      type="text"
                      value={custom.pistol}
                      onChange={(e) => setCustom({ ...custom, pistol: e.target.value })}
                      placeholder="Example: Springfield Hellcat Pro"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      Weapon light
                    </span>
                    <input
                      type="text"
                      value={custom.light}
                      onChange={(e) => setCustom({ ...custom, light: e.target.value })}
                      placeholder="Example: TLR-7 Sub, or none"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      Optic
                    </span>
                    <input
                      type="text"
                      value={custom.optic}
                      onChange={(e) => setCustom({ ...custom, optic: e.target.value })}
                      placeholder="Example: Holosun 507K, or none"
                      className={fieldClass}
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-sm uppercase tracking-[0.18em] text-white/70">Hand</span>
                      <select
                        value={custom.hand}
                        onChange={(e) => setCustom({ ...custom, hand: e.target.value })}
                        className={fieldClass}
                      >
                        <option>Right</option>
                        <option>Left</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-sm uppercase tracking-[0.18em] text-white/70">Color</span>
                      <select
                        value={custom.color}
                        onChange={(e) => setCustom({ ...custom, color: e.target.value })}
                        className={fieldClass}
                      >
                        <option>Black</option>
                        <option>Tan</option>
                        <option>Brown</option>
                      </select>
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      Anything else we should know
                    </span>
                    <textarea
                      rows={3}
                      value={custom.notes}
                      onChange={(e) => setCustom({ ...custom, notes: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                  {customReady ? (
                    <a href={customMailto} className="vx-btn vx-btn-primary w-full text-base py-4">
                      Send custom request
                    </a>
                  ) : (
                    <span className="vx-btn w-full text-base py-4 opacity-50 cursor-not-allowed">
                      Enter your pistol to continue
                    </span>
                  )}
                  <p className="text-sm text-white/55">
                    This opens an email to {CONTACT_EMAIL} with your details filled in.
                  </p>
                </div>
              ) : (
                <>
              {/* OPTIONS */}
              <div className={product.customBuild ? "mt-6 space-y-4" : "mt-8 space-y-4"}>
                {product.options.map((opt) => (
                  <label key={opt.name} className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      {opt.name}
                    </span>
                    <select
                      value={selected[opt.name]}
                      onChange={(e) =>
                        setSelected({ ...selected, [opt.name]: e.target.value })
                      }
                      className="mt-2 w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-brand focus:outline-none"
                    >
                      {opt.values.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}

                {buyable && (
                  <label className="block">
                    <span className="text-sm uppercase tracking-[0.18em] text-white/70">
                      Quantity
                    </span>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="mt-2 w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-brand focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              {/* CTA */}
              <div className="mt-8">
                {buyable ? (
                  <>
                    <label className="mb-4 flex items-start gap-3 text-sm text-white/80 leading-relaxed cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => {
                          setAgreed(e.target.checked);
                          if (e.target.checked) setError("");
                        }}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#ff6a00]"
                      />
                      <span>
                        I have read and agree to the{" "}
                        <Link
                          href={TERMS_PATH}
                          target="_blank"
                          rel="noopener"
                          className="text-brand underline"
                        >
                          Terms of Sale
                        </Link>
                        , including the firearm safety warnings, assumption of
                        risk, and limits of liability.
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={checkout}
                      disabled={busy || !agreed}
                      className="vx-btn vx-btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {busy ? "Opening checkout..." : agreed ? "Buy Now" : "Agree to the terms to buy"}
                    </button>
                  </>
                ) : (
                  <Link
                    href={`/contact?subject=${encodeURIComponent(product.name)}`}
                    className="vx-btn w-full text-base py-4"
                  >
                    {product.status === "sold-out"
                      ? "Sold out. Ask about the next batch"
                      : "Coming soon. Ask about this item"}
                  </Link>
                )}
                {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
              </div>

                </>
              )}

              <div className="mt-6 text-sm text-white/60 space-y-1">
                {product.checkoutFields && product.checkoutFields.length > 0 && (
                  <p>
                    You will enter your{" "}
                    {product.checkoutFields.map((f) => f.label.toLowerCase()).join(" and ")}{" "}
                    at checkout.
                  </p>
                )}
                <p>{product.leadTime}</p>
                <p>
                  {SHIPPING.label}: {formatPrice(SHIPPING.flatRateCents)} flat.
                  {SHIPPING.express &&
                    ` ${SHIPPING.express.shortLabel} upgrade: ${formatPrice(SHIPPING.express.flatRateCents)}, chosen at checkout.`}{" "}
                  Secure checkout by Stripe.
                </p>
              </div>

              {product.disclaimer && (
                <p className="mt-6 text-xs text-white/45 leading-relaxed">
                  {product.disclaimer}
                </p>
              )}
            </div>
          </div>
        </section>

        <Reviews reviews={reviews} slug={product.slug} />
      </main>
    </>
  );
}
