// pages/api/checkout.js
// Creates a Stripe Checkout session. Prices come from data/products.js on the
// server, never from the browser, so a buyer cannot edit the amount.
// Uses Stripe's REST API directly, so there is no extra npm dependency.
import { getProduct, isBuyable, SHIPPING } from "../../data/products";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return res
      .status(503)
      .json({ error: "Checkout is not live yet. Use the contact page to order." });
  }

  const { slug, options = {}, quantity = 1 } = req.body || {};
  const product = getProduct(slug);
  if (!product || !isBuyable(product)) {
    return res.status(400).json({ error: "That item is not available." });
  }

  const qty = Number.isInteger(quantity) && quantity >= 1 && quantity <= 5 ? quantity : 1;

  // Only accept option values that exist on the product.
  const chosen = {};
  for (const opt of product.options) {
    const value = options[opt.name];
    if (!opt.values.includes(value)) {
      return res.status(400).json({ error: `Pick a valid ${opt.name}.` });
    }
    chosen[opt.name] = value;
  }
  const optionText = Object.entries(chosen)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    `${req.headers["x-forwarded-proto"] || "https"}://${req.headers.host}`;

  // Stripe's API takes form-encoded fields with bracketed keys.
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("line_items[0][quantity]", String(qty));
  form.set("line_items[0][price_data][currency]", "usd");
  form.set("line_items[0][price_data][unit_amount]", String(product.price));
  form.set("line_items[0][price_data][product_data][name]", product.name);
  if (optionText) {
    form.set("line_items[0][price_data][product_data][description]", optionText);
  }
  SHIPPING.countries.forEach((c, i) =>
    form.set(`shipping_address_collection[allowed_countries][${i}]`, c)
  );
  form.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  form.set("shipping_options[0][shipping_rate_data][display_name]", SHIPPING.label);
  form.set(
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]",
    String(SHIPPING.flatRateCents)
  );
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "usd");
  form.set("phone_number_collection[enabled]", "true");
  (product.checkoutFields || []).slice(0, 3).forEach((f, i) => {
    form.set(`custom_fields[${i}][key]`, f.key);
    form.set(`custom_fields[${i}][type]`, "text");
    form.set(`custom_fields[${i}][label][type]`, "custom");
    form.set(`custom_fields[${i}][label][custom]`, f.label.slice(0, 50));
  });
  form.set("metadata[slug]", product.slug);
  for (const [k, v] of Object.entries(chosen)) form.set(`metadata[${k}]`, v);
  form.set("success_url", `${origin}/shop/success`);
  form.set("cancel_url", `${origin}/shop/${product.slug}`);

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
    const session = await r.json();
    if (!r.ok || !session.url) {
      throw new Error(session?.error?.message || `Stripe returned ${r.status}`);
    }
    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return res.status(500).json({ error: "Could not start checkout. Try again." });
  }
}
