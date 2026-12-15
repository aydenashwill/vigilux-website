// lib/reviews.js
// Server-only helpers for customer reviews, stored as small JSON files in a private Vercel Blob store.
//   reviews/pending/<id>.json   submitted, waiting for approval (never shown on the site)
//   reviews/approved/<id>.json  approved, shown on the site
import { put, get, list, del } from "@vercel/blob";

const PENDING = "reviews/pending/";
const APPROVED = "reviews/approved/";
const ACCESS = "private";

async function readJson(pathname) {
  const r = await get(pathname, { access: ACCESS });
  if (!r || r.statusCode !== 200 || !r.stream) return null;
  try {
    return JSON.parse(await new Response(r.stream).text());
  } catch {
    return null;
  }
}

async function writeJson(pathname, data) {
  await put(pathname, JSON.stringify(data), {
    access: ACCESS,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

async function readAll(prefix) {
  const out = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 500 });
    const items = await Promise.all(page.blobs.map((b) => readJson(b.pathname)));
    out.push(...items.filter(Boolean));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function countPending() {
  const page = await list({ prefix: PENDING, limit: 500 });
  return page.blobs.length;
}

export async function savePending(review) {
  await writeJson(`${PENDING}${review.id}.json`, review);
}

export const listPending = () => readAll(PENDING);
export const listApproved = () => readAll(APPROVED);

// Only the fields that are safe to show publicly. Never the email or full name.
export function toPublic(r) {
  return {
    id: r.id,
    slug: r.slug,
    productName: r.productName,
    rating: r.rating,
    text: r.text,
    displayName: r.displayName,
    createdAt: r.createdAt,
  };
}

// For pages. Never throws: a storage problem must not take a product page down.
export async function getPublicReviews(slug) {
  try {
    const all = (await listApproved()).map(toPublic);
    return slug ? all.filter((r) => r.slug === slug) : all;
  } catch (e) {
    console.error("reviews: could not load", e);
    return [];
  }
}

export async function approve(id) {
  const r = await readJson(`${PENDING}${id}.json`);
  if (!r) return null;
  const approved = { ...r, approvedAt: new Date().toISOString() };
  await writeJson(`${APPROVED}${id}.json`, approved);
  await del(`${PENDING}${id}.json`);
  return approved;
}

export async function remove(id) {
  const r =
    (await readJson(`${PENDING}${id}.json`)) || (await readJson(`${APPROVED}${id}.json`));
  await del([`${PENDING}${id}.json`, `${APPROVED}${id}.json`]);
  return r;
}
