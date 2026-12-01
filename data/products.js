// data/products.js
// Single source of truth for the shop. Add a product by adding an object here.
//
// price:    in cents (4500 = $45.00). Leave as null to show "Coming soon" and disable checkout.
// images:   paths under /public, e.g. "/images/products/chest-mount-1.jpg". Empty = placeholder tile.
// options:  dropdowns the buyer must pick. Selections are sent to Stripe and show on the order.
// checkoutFields: free-text questions asked on the Stripe checkout page (max 3), e.g. pistol model.
// status:   "available" | "coming-soon" | "sold-out"

export const SHIPPING = {
  flatRateCents: 600, // flat US shipping per order
  label: "Standard US Shipping",
  countries: ["US"],
};

// Images that have a white background (drawings and renders). They get a white tile
// so black parts stay visible on the dark site.
export const LIGHT_BG_IMAGES = [
  "/images/sidecar/kit-parts.png",
  "/images/products/iwb-sidecar-holster.png",
];

export function isLightImage(src) {
  return LIGHT_BG_IMAGES.includes(src);
}

export const products = [
  {
    slug: "sidecar-conversion-kit",
    name: "Sidecar Conversion Kit",
    tagline: "Turn the appendix holster you already own into a sidecar rig.",
    price: 3500,
    status: "available",
    category: "Kits",
    images: ["/images/sidecar/studio.webp", "/images/sidecar/kit-parts.png", "/images/sidecar/overhead.webp"],
    learnMore: "/sidecar-kit",
    guide: "/docs/sidecar-kit-install-guide.pdf",
    description:
      "Bolt a spare-mag carrier and a concealment claw onto the appendix holster you already own. One rig, gun and reload together, without starting over.",
    bullets: [
      "Fits most appendix IWB Kydex holsters with a flat flange",
      "Mag carrier, bridge plate, claw, and #8-32 hardware included",
      "5.5 mm brad point bit, paint marker, and install card in the box",
      "Designed and printed in house",
    ],
    options: [
      { name: "Color", values: ["Black", "Tan", "Brown"] },
    ],
    leadTime: "Made to order.",
    disclaimer:
      "Drilling may void your holster maker's warranty. Verify fit and retention after install.",
  },
  {
    slug: "iwb-holster",
    name: "IWB Sidecar Holster",
    tagline: "The complete rig, built and assembled for your pistol.",
    price: 6000,
    status: "available",
    category: "Holsters",
    images: ["/images/products/iwb-sidecar-holster.png"],
    description:
      "A complete inside-the-waistband sidecar holster with mag carrier and claw, built per order for your exact pistol setup. For anyone who would rather skip the conversion.",
    bullets: [
      "Built for your specific pistol, light, and optic",
      "Mag carrier and concealment claw installed",
      "Made to order in Mississippi",
    ],
    options: [
      { name: "Hand", values: ["Right", "Left"] },
      { name: "Color", values: ["Black", "Tan", "Brown"] },
    ],
    // Free-text questions asked on the Stripe checkout page (max 3 per product).
    checkoutFields: [
      { key: "pistol", label: "Pistol make and model" },
      { key: "lightoptic", label: "Weapon light and optic (or none)" },
    ],
    leadTime: "Made to order.",
    disclaimer: "",
  },
  {
    slug: "qls-compatible-chest-harness",
    name: "QLS-Compatible Chest Harness",
    tagline: "Run the holster you already own on your chest.",
    price: 5000,
    status: "available",
    category: "Harnesses",
    images: [],
    description:
      "A chest-mounted receiver platform that accepts the Safariland QLS 19 fork. Clip your existing QLS-equipped holster in and go, no new holster required.",
    bullets: [
      "Accepts the Safariland QLS 19 locking fork",
      "Works with any holster already set up with a QLS fork",
      "Made to order in Mississippi",
    ],
    options: [{ name: "Color", values: ["Black", "Tan", "Brown"] }],
    leadTime: "Made to order.",
    disclaimer:
      "Not a Safariland product. Safariland and QLS are trademarks of Safariland, LLC. Vigilux is not affiliated with or endorsed by Safariland.",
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
