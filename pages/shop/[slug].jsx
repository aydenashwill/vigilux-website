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
  SHIPPING,
} from "../../data/products";

export function getStaticPaths() {
  return {
    paths: products.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { product: getProduct(params.slug) } };
}

export default function ProductPage({ product }) {
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(product.options.map((o) => [o.name, o.values[0]]))
  );
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  const buyable = isBuyable(product);

  async function checkout() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: product.slug, options: selected, quantity }),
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
              <div className="vx-card overflow-hidden aspect-[4/3]">
                {images.length > 0 ? (
                  <img
                    src={images[activeImage]}
                    alt={product.name}
                    className={[
                      "w-full h-full object-contain p-6",
                      isLightImage(images[activeImage]) ? "bg-white" : "",
                    ].join(" ")}
                  />
                ) : (
                  <ProductImage product={product} />
                )}
              </div>
              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-5 gap-3">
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
                        className={[
                          "w-full h-full object-contain p-1",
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

              {/* OPTIONS */}
              <div className="mt-8 space-y-4">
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
                  <button
                    type="button"
                    onClick={checkout}
                    disabled={busy}
                    className="vx-btn vx-btn-primary w-full text-base py-4 disabled:opacity-60"
                  >
                    {busy ? "Opening checkout..." : "Buy Now"}
                  </button>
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
      </main>
    </>
  );
}
