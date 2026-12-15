// pages/api/reviews/submit.js
// Takes a review from the public form and stores it as pending. Nothing is published here.
import { randomUUID } from "crypto";
import { getProduct } from "../../../data/products";
import { savePending, countPending } from "../../../lib/reviews";

const MAX_PENDING = 200;

function displayName(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  const last = parts.length > 1 ? ` ${parts[parts.length - 1].charAt(0).toUpperCase()}.` : "";
  return first + last;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const b = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot: real people never see or fill this field. Pretend it worked.
  if (typeof b.website === "string" && b.website.trim() !== "") {
    return res.status(200).json({ ok: true });
  }

  const product = getProduct(String(b.slug || ""));
  const rating = Number(b.rating);
  const text = String(b.text || "").trim();
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();

  if (!product) return res.status(400).json({ error: "Pick the product you bought." });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    return res.status(400).json({ error: "Pick a star rating from 1 to 5." });
  if (text.length < 10 || text.length > 1500)
    return res.status(400).json({ error: "Write between 10 and 1500 characters." });
  if (name.length < 2 || name.length > 60)
    return res.status(400).json({ error: "Enter your name." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120)
    return res.status(400).json({ error: "Enter the email you used on your order." });
  if (b.consent !== true)
    return res.status(400).json({ error: "Tick the box to let us post your review." });

  try {
    if ((await countPending()) >= MAX_PENDING) {
      return res.status(429).json({ error: "We can't take new reviews right now. Please email us instead." });
    }
    await savePending({
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      slug: product.slug,
      productName: product.name,
      rating,
      text,
      name,
      displayName: displayName(name),
      email,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("reviews: submit failed", e);
    return res.status(500).json({ error: "Something went wrong saving your review. Please try again." });
  }
}
