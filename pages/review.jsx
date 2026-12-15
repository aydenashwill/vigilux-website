// pages/review.jsx
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { products } from "../data/products";

const fieldClass =
  "mt-2 w-full bg-black border border-white/20 px-4 py-3 text-white placeholder-white/30 focus:border-brand focus:outline-none";

export default function ReviewPage() {
  const router = useRouter();
  const [form, setForm] = useState({ slug: "", rating: 0, text: "", name: "", email: "", consent: false, website: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  useEffect(() => {
    const q = router.query.product;
    if (typeof q === "string" && products.some((p) => p.slug === q)) {
      setForm((f) => (f.slug ? f : { ...f, slug: q }));
    }
  }, [router.query.product]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.slug) return setError("Pick the product you bought.");
    if (!form.rating) return setError("Pick a star rating.");
    setBusy(true);
    try {
      const r = await fetch("/api/reviews/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Head>
        <title>Leave a Review | Vigilux</title>
        <meta name="description" content="Tell us how your Vigilux gear is working out." />
      </Head>
      <main className="bg-black text-white">
        <section className="vx-container pt-16 pb-24 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-heading uppercase tracking-[0.14em]">Leave a Review</h1>

          {done ? (
            <div className="mt-8 vx-card p-8">
              <p className="text-lg">Thank you. Your review is in.</p>
              <p className="mt-3 vx-muted">
                We read every one before it goes on the site, so it may take a day or two to show up.
              </p>
              <Link href="/shop" className="vx-btn mt-6">
                Back to the shop
              </Link>
            </div>
          ) : (
            <>
              <p className="mt-4 vx-muted">
                Bought something from us? Tell us how it is working out, good or bad. It helps the next
                person decide, and it helps us build better gear.
              </p>
              <form onSubmit={submit} className="mt-8 space-y-6" noValidate>
                <label className="block">
                  <span className="text-sm text-white/70">What did you buy?</span>
                  <select className={fieldClass} value={form.slug} onChange={set("slug")} required>
                    <option value="">Choose a product</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <span className="text-sm text-white/70">Your rating</span>
                  <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={form.rating === n}
                        aria-label={`${n} star${n > 1 ? "s" : ""}`}
                        onClick={() => setForm((f) => ({ ...f, rating: n }))}
                        className={`text-4xl leading-none px-1 ${n <= form.rating ? "text-brand" : "text-white/25"}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="text-sm text-white/70">Your review</span>
                  <textarea
                    className={fieldClass}
                    rows={6}
                    maxLength={1500}
                    value={form.text}
                    onChange={set("text")}
                    placeholder="Fit, retention, comfort, how it carries, anything you would tell a friend."
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-white/70">Your name</span>
                  <input className={fieldClass} maxLength={60} value={form.name} onChange={set("name")} autoComplete="name" required />
                  <span className="mt-1 block text-xs text-white/45">
                    Shown as your first name and last initial, like "James L."
                  </span>
                </label>

                <label className="block">
                  <span className="text-sm text-white/70">Email you ordered with</span>
                  <input className={fieldClass} type="email" maxLength={120} value={form.email} onChange={set("email")} autoComplete="email" required />
                  <span className="mt-1 block text-xs text-white/45">
                    Never shown. We only use it to match your review to your order.
                  </span>
                </label>

                {/* Hidden from people. Bots that fill it in are ignored. */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                  </label>
                </div>

                <label className="flex items-start gap-3 text-sm text-white/80">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-[#ff6a00]" checked={form.consent} onChange={set("consent")} />
                  <span>Vigilux may post this review on its website and social media with my first name and last initial.</span>
                </label>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <button type="submit" disabled={busy} className="vx-btn vx-btn-primary w-full text-base py-4 disabled:opacity-50">
                  {busy ? "Sending..." : "Submit Review"}
                </button>
              </form>
            </>
          )}
        </section>
      </main>
    </>
  );
}
