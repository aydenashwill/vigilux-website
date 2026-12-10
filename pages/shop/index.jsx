// pages/shop/index.jsx
import Head from "next/head";
import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export default function Shop() {
  return (
    <>
      <Head>
        <title>EDC Gear | Vigilux</title>
        <meta
          name="description"
          content="Holsters, mounts, and EDC gear designed and built by Vigilux."
        />
      </Head>

      <main className="bg-black text-white">
        <section className="vx-container pt-16 pb-10">
          <p className="vx-hero-kicker">Vigilux Gear</p>
          <h1 className="mt-4 font-heading uppercase tracking-[0.10em] text-4xl md:text-5xl">
            EDC Gear
          </h1>
          <p className="mt-5 vx-muted max-w-2xl text-base md:text-lg leading-relaxed">
            Holsters, mounts, and EDC gear. Designed, printed, and tested in
            house. Small batches, made to order.
          </p>
        </section>

        {/* FEATURED: SIDECAR KIT */}
        <section className="vx-container pb-10">
          <div className="vx-card overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <img
              src="/images/sidecar/photos/kit-01-parts.jpg"
              alt="Vigilux Sidecar Conversion Kit"
              className="w-full h-full object-cover"
            />
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <div className="text-sm uppercase tracking-[0.18em] text-brand">
                Featured
              </div>
              <h2 className="mt-3 font-heading uppercase tracking-[0.06em] text-2xl md:text-3xl">
                Sidecar Conversion Kit
              </h2>
              <p className="mt-3 text-white/75 leading-relaxed">
                Bolt a spare-mag carrier and a concealment claw onto the appendix
                holster you already own.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/shop/sidecar-conversion-kit" className="vx-btn vx-btn-primary">
                  Shop the Kit
                </Link>
                <Link href="/sidecar-kit" className="vx-btn">
                  How It Works
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="vx-container pb-24">
          <h2 className="mb-6 text-sm uppercase tracking-[0.18em] text-white/80">
            All Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
