// Single data-access seam for the catalog.
//
// Every page reads products and brand info THROUGH these functions and never
// imports the JSON directly. Today the source is a static JSON file; swapping
// it for a database or CMS later means rewriting the bodies of these functions
// only — the pages stay untouched. This is the "port" for a future admin
// dashboard.

import catalog from "../data/products.json";

/** All products, in catalog order. */
export function getAllProducts() {
  return catalog.products;
}

/** One product by its slug (`id`), or null if not found. */
export function getProductBySlug(slug) {
  return catalog.products.find((product) => product.id === slug) || null;
}

/** Brand block (name, tagline, WhatsApp details). */
export function getBrand() {
  return catalog.brand;
}

/**
 * Build a wa.me URL. When a product is passed, its name and price are appended
 * to the pre-filled message so the seller sees the context immediately.
 */
export function buildWhatsAppUrl(product) {
  const { whatsapp_number, whatsapp_message } = catalog.brand;
  const context = product
    ? `\n\n我想看：${product.name}（${product.currency} ${product.price}）`
    : "";
  const text = encodeURIComponent(`${whatsapp_message}${context}`);
  return `https://wa.me/${whatsapp_number}?text=${text}`;
}

/**
 * Derive the filter options from the actual data so filters can never drift out
 * of sync with the catalog. Returns:
 *   { herbTypes: string[], moods: string[], priceBuckets: [{id,label,min,max}] }
 */
export function getFilterOptions() {
  const products = catalog.products;

  const herbTypes = unique(products.map((p) => p.herbType));
  const moods = unique(products.flatMap((p) => p.moods || [p.mood]));
  const priceBuckets = buildPriceBuckets(products);

  return { herbTypes, moods, priceBuckets };
}

/** Does a product fall inside a given price bucket? */
export function productInPriceBucket(product, bucket) {
  if (!bucket) return true;
  const price = product.price;
  const aboveMin = bucket.min == null || price >= bucket.min;
  const belowMax = bucket.max == null || price <= bucket.max;
  return aboveMin && belowMax;
}

// --- helpers ---------------------------------------------------------------

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

// Split the observed price range into up to three human-readable buckets.
// With few products this yields a small, sensible set; it scales to 10–30.
function buildPriceBuckets(products) {
  const prices = products.map((p) => p.price);
  const currency = products[0]?.currency ?? "RM";
  if (prices.length === 0) return [];

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if (min === max) {
    return [{ id: "all-prices", label: `${currency} ${min}`, min, max }];
  }

  // Two thirds across the range → three buckets.
  const t1 = Math.round(min + (max - min) / 3);
  const t2 = Math.round(min + (2 * (max - min)) / 3);

  return [
    { id: "low", label: `${currency} ${t1} 以下`, min: null, max: t1 },
    { id: "mid", label: `${currency} ${t1}–${t2}`, min: t1, max: t2 },
    { id: "high", label: `${currency} ${t2} 以上`, min: t2, max: null }
  ];
}
