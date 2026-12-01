// pages/shop/index.jsx
import Head from "next/head";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export default function Shop() {
  return (
    <>
      <Head>
        <title>Shop | Vigilux</title>
        <meta
          name="description"
          content="Holsters, mounts, and EDC gear designed and built by Vigilux."
        />
      </Head>

      <main className="bg-black text-white">
        <section className="vx-container pt-16 pb-10">
          <p className="vx-hero-kicker">Vigilux Gear</p>
          <h1 className="mt-4 font-heading uppercase tracking-[0.10em] text-4xl md:text-5xl">
            Shop
          </h1>
          <p className="mt-5 vx-muted max-w-2xl text-base md:text-lg leading-relaxed">
            Holsters, mounts, and EDC gear. Designed, printed, and tested in
            house. Small batches, made to order.
          </p>
        </section>

        <section className="vx-container pb-24">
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
