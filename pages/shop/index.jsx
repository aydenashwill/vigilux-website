// pages/shop/index.jsx
import Head from "next/head";
import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";
import { H1, H2, Kicker, PageKicker } from "../../components/ui";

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
        <section className="vx-container pt-16 pb-4">
          <PageKicker>Vigilux Gear</PageKicker>
          <h1 className={H1}>EDC Gear</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg [text-wrap:pretty]">
            Holsters, mounts, and EDC gear. Designed, printed, and tested in
            house. Small batches, made to order.
          </p>
        </section>

        {/* FEATURED: SIDECAR KIT */}
        <section className="vx-container pt-12 sm:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            <div className="overflow-hidden border border-white/10">
              <img
                src="/images/sidecar/photos/kit-01-parts.jpg"
                alt="Vigilux Sidecar Conversion Kit"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <Kicker>Featured</Kicker>
              <h2 className={H2}>Sidecar Conversion Kit</h2>
              <p className="mt-3 vx-muted leading-relaxed">
                Bolt a spare-mag carrier and a concealment claw onto the appendix
                holster you already own.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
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

        <section className="vx-container pt-16 sm:pt-24 pb-24">
          <Kicker>Shop</Kicker>
          <h2 className={H2}>All Products</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
