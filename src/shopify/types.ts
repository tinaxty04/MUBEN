// ── Shopify Storefront API response shapes ────────────────────────────────────

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
}

export interface ShopifyMetafield {
  key: string;
  value: string;
  type: string;
}

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyPriceRange {
  minVariantPrice: ShopifyMoney;
  maxVariantPrice: ShopifyMoney;
}

export interface ShopifyProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
  selectedOptions: Array<{ name: string; value: string }>;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  tags: string[];
  vendor: string;
  availableForSale: boolean;
  priceRange: ShopifyPriceRange;
  images: { nodes: ShopifyImage[] };
  variants: { nodes: ShopifyProductVariant[] };
  // Muben custom metafields (namespace: "custom")
  metafields: Array<ShopifyMetafield | null>;
}

export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage | null;
  products: { nodes: ShopifyProduct[]; pageInfo: ShopifyPageInfo };
}

export interface ShopifyPageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
  endCursor: string | null;
}

// ── Cart types ────────────────────────────────────────────────────────────────

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: Pick<ShopifyProduct, "id" | "handle" | "title" | "images">;
    price: ShopifyMoney;
  };
  cost: {
    totalAmount: ShopifyMoney;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: { nodes: ShopifyCartLine[] };
  cost: {
    subtotalAmount: ShopifyMoney;
    totalAmount: ShopifyMoney;
    totalTaxAmount: ShopifyMoney | null;
  };
}

export interface ShopifyUserError {
  field: string[] | null;
  message: string;
  code?: string;
}

// ── Muben metafield keys ──────────────────────────────────────────────────────
// These must match the metafield definitions in your Shopify admin.
// Admin → Settings → Custom data → Products

export const MUBEN_METAFIELDS = [
  { namespace: "custom", key: "artisan_name" },         // e.g. "Chen Lihua"
  { namespace: "custom", key: "artisan_chinese" },      // e.g. "陈丽华"
  { namespace: "custom", key: "village" },              // e.g. "Xizhou Village"
  { namespace: "custom", key: "province" },             // e.g. "Yunnan"
  { namespace: "custom", key: "technique" },            // e.g. "Bai Minority Brocade"
  { namespace: "custom", key: "creation_days" },        // e.g. "94"
  { namespace: "custom", key: "edition" },              // e.g. "Edition 1 of 1"
  { namespace: "custom", key: "artisan_bio" },          // Long text
  { namespace: "custom", key: "artisan_portrait_url" }, // Image URL
  { namespace: "custom", key: "materials" },            // e.g. "Hand-spun silk..."
  { namespace: "custom", key: "product_type_label" },   // e.g. "one-of-one"
] as const;

export type MubenMetafieldKey = typeof MUBEN_METAFIELDS[number]["key"];
