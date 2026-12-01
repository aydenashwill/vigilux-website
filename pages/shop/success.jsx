// pages/shop/success.jsx
import Head from "next/head";
import Link from "next/link";

export default function Success() {
  return (
    <>
      <Head>
        <title>Order received | Vigilux</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="bg-black text-white">
        <section className="vx-container py-28 text-center">
          <p className="vx-hero-kicker justify-center">Order received</p>
          <h1 className="mt-4 font-heading uppercase tracking-[0.10em] text-4xl md:text-5xl">
            Thank you
          </h1>
          <p className="mt-6 vx-muted max-w-xl mx-auto leading-relaxed">
            Your payment went through and a receipt is on its way to your email.
            You will get a second email with tracking when your order ships.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Link href="/shop" className="vx-btn vx-btn-primary">
              Back to shop
            </Link>
            <Link href="/contact" className="vx-btn">
              Question about your order
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
