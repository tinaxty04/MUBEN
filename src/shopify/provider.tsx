import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product, Artisan } from "../design-system/types";
import { isShopifyConfigured, storefrontFetch } from "./client";
import { GET_PRODUCTS } from "./queries";
import { buildProductRegistry } from "./transforms";
import type { ShopifyProduct } from "./types";
// Mock data fallback — used until Shopify credentials are configured
import { products as mockProducts, artisans as mockArtisans } from "../data/cms";

// ── Context ───────────────────────────────────────────────────────────────────

interface ShopifyContextType {
  products: Record<string, Product>;
  artisans: Record<string, Artisan>;
  loading: boolean;
  error: string | null;
  isLive: boolean; // true when connected to real Shopify store
}

const ShopifyContext = createContext<ShopifyContextType>({
  products: mockProducts,
  artisans: mockArtisans,
  loading: false,
  error: null,
  isLive: false,
});

export function useShopifyData() {
  return useContext(ShopifyContext);
}

// ── Provider ──────────────────────────────────────────────────────────────────

interface GetProductsResult {
  products: {
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    nodes: ShopifyProduct[];
  };
}

async function fetchAllProducts(): Promise<ShopifyProduct[]> {
  const allProducts: ShopifyProduct[] = [];
  let cursor: string | null = null;
  let hasNext = true;

  while (hasNext) {
    const data = await storefrontFetch<GetProductsResult>(GET_PRODUCTS, {
      first: 50,
      after: cursor,
      sortKey: "CREATED_AT",
      reverse: true,
    });

    allProducts.push(...data.products.nodes);
    hasNext = data.products.pageInfo.hasNextPage;
    cursor = data.products.pageInfo.endCursor;
  }

  return allProducts;
}

export function ShopifyProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Record<string, Product>>(mockProducts);
  const [artisans, setArtisans] = useState<Record<string, Artisan>>(mockArtisans);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isLive = isShopifyConfigured();

  useEffect(() => {
    if (!isLive) return;

    setLoading(true);
    setError(null);

    fetchAllProducts()
      .then((shopifyProducts) => {
        const { products: liveProducts, artisans: liveArtisans } =
          buildProductRegistry(shopifyProducts);
        setProducts(liveProducts);
        setArtisans(liveArtisans);
      })
      .catch((err: Error) => {
        console.error("[Muben] Shopify fetch failed:", err.message);
        setError(err.message);
        // Keep mock data on error
      })
      .finally(() => setLoading(false));
  }, [isLive]);

  return (
    <ShopifyContext.Provider value={{ products, artisans, loading, error, isLive }}>
      {/* Dev indicator — remove before production */}
      {process.env.NODE_ENV === "development" && (
        <div
          style={{
            position: "fixed",
            bottom: 6,
            right: 6,
            zIndex: 9999,
            fontSize: 9,
            letterSpacing: "0.15em",
            padding: "4px 8px",
            fontFamily: "'Jost', sans-serif",
            background: isLive ? "rgba(20,80,40,0.9)" : "rgba(60,40,20,0.9)",
            color: isLive ? "#6ee7a0" : "#e7b96e",
            backdropFilter: "blur(6px)",
          }}
        >
          {isLive ? `✓ SHOPIFY LIVE` : `◌ MOCK DATA`}
        </div>
      )}
      {children}
    </ShopifyContext.Provider>
  );
}

// ── Convenience hook: single product ─────────────────────────────────────────

export function useShopifyProduct(slug: string): Product | undefined {
  const { products } = useShopifyData();
  return products[slug];
}

// ── Convenience hook: products array ─────────────────────────────────────────

export function useShopifyProducts(slugs?: string[]): Product[] {
  const { products } = useShopifyData();
  if (!slugs) return Object.values(products);
  return slugs.map((s) => products[s]).filter(Boolean) as Product[];
}
