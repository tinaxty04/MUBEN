// ── Shopify API response → app types ─────────────────────────────────────────
// Maps ShopifyProduct to our internal Product type so all existing modules
// continue to work without modification after migrating to live data.

import type { Product, Artisan, ImageAsset } from "../design-system/types";
import type { ShopifyProduct, ShopifyCartLine, MubenMetafieldKey } from "./types";

// ── Helper: pull a metafield value by key ─────────────────────────────────────

function metafield(
  product: ShopifyProduct,
  key: MubenMetafieldKey
): string {
  const mf = product.metafields?.find((m) => m?.key === key);
  return mf?.value ?? "";
}

// ── Product transform ─────────────────────────────────────────────────────────

export function shopifyProductToProduct(p: ShopifyProduct): Product {
  const firstVariant = p.variants.nodes[0];
  const price = parseFloat(firstVariant?.price.amount ?? p.priceRange.minVariantPrice.amount);
  const currency = (firstVariant?.price.currencyCode ?? p.priceRange.minVariantPrice.currencyCode) as "USD" | "CNY";

  const images: ImageAsset[] = p.images.nodes.map((img) => ({
    url: img.url,
    alt: img.altText ?? p.title,
  }));

  const productTypeLabel = metafield(p, "product_type_label") || "one-of-one";

  return {
    id: p.id,
    slug: p.handle,
    edition: metafield(p, "edition") || "Edition 1 of 1",
    productType: productTypeLabel as Product["productType"],
    name: { en: p.title },
    description: { en: p.description },
    artisanSlug: slugify(metafield(p, "artisan_name")),
    village: metafield(p, "village"),
    province: metafield(p, "province"),
    technique: metafield(p, "technique"),
    materials: { en: metafield(p, "materials") },
    creationDays: parseInt(metafield(p, "creation_days"), 10) || 0,
    price,
    currency,
    images: images.length > 0 ? images : [{ url: "", alt: p.title }],
    category: shopifyTypeToCategory(p.productType),
    available: p.availableForSale,
    year: new Date().getFullYear(),
  };
}

// ── Artisan transform ─────────────────────────────────────────────────────────
// Builds a minimal Artisan from product metafields.
// In production, artisans should be Shopify metaobjects or a Sanity dataset.

export function shopifyProductToArtisan(p: ShopifyProduct): Artisan {
  const name = metafield(p, "artisan_name");
  const portraitUrl = metafield(p, "artisan_portrait_url");
  const bio = metafield(p, "artisan_bio");

  return {
    slug: slugify(name),
    name,
    chineseName: metafield(p, "artisan_chinese"),
    age: 0,
    village: metafield(p, "village"),
    province: metafield(p, "province"),
    technique: metafield(p, "technique"),
    yearsExperience: 0,
    bio: { en: bio },
    portrait: { url: portraitUrl, alt: name },
    workImages: p.images.nodes.map((img) => ({ url: img.url, alt: img.altText ?? name })),
  };
}

// ── Cart line transform ───────────────────────────────────────────────────────

export function shopifyCartLineToCartItem(line: ShopifyCartLine) {
  return {
    productSlug: line.merchandise.product.handle,
    lineId: line.id,
    variantId: line.merchandise.id,
    quantity: line.quantity,
    addedAt: Date.now(),
  };
}

// ── Utilities ─────────────────────────────────────────────────────────────────

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function shopifyTypeToCategory(type: string): Product["category"] {
  const t = type.toLowerCase();
  if (t.includes("bag") || t.includes("tote") || t.includes("pouch")) return "bag";
  if (t.includes("scarf") || t.includes("wrap") || t.includes("shawl")) return "scarf";
  if (t.includes("home") || t.includes("pillow") || t.includes("runner")) return "home";
  if (t.includes("wear") || t.includes("jacket") || t.includes("vest")) return "wearable";
  return "textile";
}

// ── Collection builder ────────────────────────────────────────────────────────
// Converts a list of Shopify products into our products/artisans dictionaries.

export function buildProductRegistry(
  shopifyProducts: ShopifyProduct[]
): { products: Record<string, Product>; artisans: Record<string, Artisan> } {
  const products: Record<string, Product> = {};
  const artisans: Record<string, Artisan> = {};

  for (const sp of shopifyProducts) {
    const product = shopifyProductToProduct(sp);
    products[product.slug] = product;

    const artisanName = metafield(sp, "artisan_name");
    if (artisanName) {
      const artisan = shopifyProductToArtisan(sp);
      if (!artisans[artisan.slug]) {
        artisans[artisan.slug] = artisan;
      } else {
        // Merge work images across multiple products from the same artisan
        artisans[artisan.slug].workImages.push(...artisan.workImages);
      }
    }
  }

  return { products, artisans };
}
