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
export const LIGHT_BG_IMAGES = [];

// Finished studio renders with their own background. They fill the whole tile.
export const COVER_IMAGES = [
];

// Real product photos (3:2, dark backdrop). Shown whole on the product page, cropped to fill in tiles.
export function isPhotoImage(src) {
  return /\/(holster|photos|chest-harness)\/[^/]+\.jpg$/.test(src);
}

export function isCoverImage(src) {
  return COVER_IMAGES.includes(src);
}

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
    images: [
      "/images/sidecar/photos/kit-01-parts.jpg",
      "/images/sidecar/photos/kit-03-installed.jpg",
      "/images/sidecar/photos/kit-04-angle.jpg",
      "/images/sidecar/photos/kit-02-assembled.jpg",
    ],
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
    images: [
      "/images/products/holster/holster-01-front.jpg",
      "/images/products/holster/holster-06-sidecar-bench.jpg",
      "/images/products/holster/holster-03-angle.jpg",
      "/images/products/holster/holster-02-front-low.jpg",
      "/images/products/holster/holster-04-flat.jpg",
      "/images/products/holster/holster-05-back.jpg",
    ],
    // Where to center the square thumbnail crop for photos whose subject is off center.
    imageFocus: {
      "/images/products/holster/holster-06-sidecar-bench.jpg": "22% 50%",
    },
    imageCaptions: {
      "/images/products/holster/holster-06-sidecar-bench.jpg":
        "Shown with a printed test-fit model, not a firearm.",
    },
    description:
      "A complete inside-the-waistband sidecar holster with mag carrier and claw, built per order for your pistol. For anyone who would rather skip the conversion. Don't see your setup? Use the Custom build tab.",
    bullets: [
      "Built for SIG P365 XL, X-Macro, and Fuse, Glock 43X, Glock 19 and 17, and Springfield Echelon 4.0FC",
      "Light-bearing fits for the TLR-7, TLR-7 HL-X, TLR-1, and SureFire X300",
      "Right or left hand",
      "Mag carrier and concealment claw installed",
      "Made to order in Mississippi",
    ],
    options: [
      {
        name: "Pistol and light",
        values: [
          "SIG P365 XL",
          "SIG P365 X-Macro",
          "SIG P365 Fuse",
          "SIG P365 XL + TLR-7",
          "SIG P365 X-Macro + TLR-7",
          "SIG P365 Fuse + TLR-7",
          "Glock 43X",
          "Glock 19 + TLR-1",
          "Glock 17 + TLR-1",
          "Glock 19 + SureFire X300",
          "Glock 17 + SureFire X300",
          "Springfield Echelon 4.0FC + TLR-7 HL-X",
        ],
      },
      { name: "Hand", values: ["Right", "Left"] },
      { name: "Color", values: ["Black", "Tan", "Brown"] },
    ],
    // Shows a "Custom build" tab on the product page that emails a request instead of checking out.
    customBuild: true,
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
    images: [
      "/images/products/chest-harness/chest-harness-01-mount-side.jpg",
      "/images/products/chest-harness/chest-harness-04-strap.jpg",
      "/images/products/chest-harness/chest-harness-03-holster-on.jpg",
      "/images/products/chest-harness/chest-harness-02-holster-off.jpg",
      "/images/products/chest-harness/chest-harness-05-logo.jpg",
    ],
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
