// pages/reviews-admin.jsx
// Private page for approving reviews. Open it with the key after the # in the link.
import Head from "next/head";
import { useCallback, useEffect, useState } from "react";
import { Stars } from "../components/Reviews";

export default function ReviewsAdmin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async (k) => {
    setError("");
    const r = await fetch("/api/reviews/admin", { headers: { "x-admin-key": k } });
    if (r.status === 401) return setError("This link is not valid. Use the admin link exactly as it was given to you.");
    if (!r.ok) return setError("Could not load reviews. Try again in a minute.");
    setData(await r.json());
  }, []);

  useEffect(() => {
    const k = window.location.hash.replace(/^#/, "");
    setKey(k);
    if (k) load(k);
    else setError("This link is missing its key.");
  }, [load]);

  async function act(action, id) {
    if (action === "delete" && !window.confirm("Delete this review for good?")) return;
    setBusyId(id);
    const r = await fetch("/api/reviews/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ action, id }),
    });
    setBusyId("");
    if (!r.ok) return setError("That did not go through. Try again.");
    load(key);
  }

  const Card = ({ r, pending }) => (
    <div className="vx-card p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Stars rating={r.rating} className="text-lg" />
        <span className="text-xs text-white/50">{new Date(r.createdAt).toLocaleString()}</span>
      </div>
      <p className="mt-1 text-sm text-white/60">{r.productName}</p>
      <p className="mt-3 whitespace-pre-line">{r.text}</p>
      <p className="mt-3 text-sm text-white/70">
        {r.name} (shows as {r.displayName}) · {r.email}
      </p>
      <div className="mt-4 flex gap-3">
        {pending && (
          <button className="vx-btn vx-btn-primary" disabled={busyId === r.id} onClick={() => act("approve", r.id)}>
            Approve
          </button>
        )}
        <button className="vx-btn" disabled={busyId === r.id} onClick={() => act("delete", r.id)}>
          {pending ? "Delete" : "Remove from site"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Reviews Admin | Vigilux</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="bg-black text-white">
        <section className="vx-container pt-12 pb-24 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]">Reviews Admin</h1>
          {error && <p className="mt-6 text-red-400">{error}</p>}
          {data && (
            <>
              <h2 className="mt-10 text-lg font-heading uppercase tracking-[0.14em]">
                Waiting for approval ({data.pending.length})
              </h2>
              <div className="mt-4 space-y-4">
                {data.pending.length === 0 && <p className="vx-muted">Nothing waiting.</p>}
                {data.pending.map((r) => (
                  <Card key={r.id} r={r} pending />
                ))}
              </div>
              <h2 className="mt-12 text-lg font-heading uppercase tracking-[0.14em]">
                Live on the site ({data.approved.length})
              </h2>
              <div className="mt-4 space-y-4">
                {data.approved.length === 0 && <p className="vx-muted">None yet.</p>}
                {data.approved.map((r) => (
                  <Card key={r.id} r={r} />
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}
