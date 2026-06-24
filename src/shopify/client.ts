// ── Storefront API client ─────────────────────────────────────────────────────
// Reads VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN.
// When credentials are absent the app falls back to mock CMS data automatically.

const STOREFRONT_API_VERSION = "2024-10";

export function isShopifyConfigured(): boolean {
  return !!(
    import.meta.env.VITE_SHOPIFY_STORE_DOMAIN &&
    import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  );
}

function getEndpoint(): string {
  return `https://${import.meta.env.VITE_SHOPIFY_STORE_DOMAIN}/api/${STOREFRONT_API_VERSION}/graphql.json`;
}

export interface StorefrontResponse<T> {
  data: T;
  errors?: Array<{ message: string; locations?: unknown }>;
}

export async function storefrontFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  if (!isShopifyConfigured()) {
    throw new Error("Shopify not configured — using mock data");
  }

  const response = await fetch(getEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token":
        import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Storefront API HTTP ${response.status}: ${response.statusText}`);
  }

  const json: StorefrontResponse<T> = await response.json();

  if (json.errors?.length) {
    const messages = json.errors.map((e) => e.message).join("; ");
    throw new Error(`Storefront API error: ${messages}`);
  }

  return json.data;
}
