// data/products.js
// Single source of truth for the shop. Add a product by adding an object here.
//
// price:    in cents (4500 = $45.00). Leave as null to show "Coming soon" and disable checkout.
// images:   paths under /public, e.g. "/images/products/chest-mount-1.jpg". Empty = placeholder tile.
// options:  dropdowns the buyer must pick. Selections are sent to Stripe and show on the order.
// status:   "available" | "coming-soon" | "sold-out"

export const SHIPPING = {
  flatRateCents: 800, // flat US shipping per order
  label: "Standard US Shipping",
  countries: ["US"],
};

export const products = [
  {
    slug: "chest-mount-qls-compatible",
    name: "Chest Mount, QLS-Compatible",
    tagline: "Run the holster you already own on your chest rig.",
    price: null,
    status: "coming-soon",
    category: "Mounts",
    images: [],
    description:
      "A chest-mounted receiver platform that accepts the Safariland QLS 19 fork. Clip your existing QLS-equipped holster in and go, no new holster required.",
    bullets: [
      "Accepts the Safariland QLS 19 locking fork",
      "Works with any holster already set up with a QLS fork",
      "Made to order in Mississippi",
    ],
    options: [
      { name: "Color", values: ["Black"] },
    ],
    leadTime: "Made to order. Lead time TBD.",
    disclaimer:
      "Not a Safariland product. Safariland and QLS are trademarks of Safariland, LLC. Vigilux is not affiliated with or endorsed by Safariland.",
  },
  {
    slug: "iwb-holster",
    name: "IWB Holster",
    tagline: "Printed to fit your pistol, light, and optic.",
    price: null,
    status: "coming-soon",
    category: "Holsters",
    images: [],
    description:
      "Inside-the-waistband holster built per order for your exact pistol setup.",
    bullets: [
      "Built for your specific pistol and light combination",
      "Optic cut standard",
      "Made to order in Mississippi",
    ],
    options: [
      { name: "Pistol", values: ["Contact for fit"] },
      { name: "Hand", values: ["Right", "Left"] },
      { name: "Color", values: ["Black"] },
    ],
    leadTime: "Made to order. Lead time TBD.",
    disclaimer: "",
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function formatPrice(cents) {
  if (cents == null) return "Coming soon";
  return `$${(cents / 100).toFixed(2)}`;
}

export function isBuyable(p) {
  return p.status === "available" && Number.isInteger(p.price) && p.price > 0;
}
