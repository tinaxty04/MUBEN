import { MUBEN_METAFIELDS } from "./types";

// ── Shared fragments ──────────────────────────────────────────────────────────

const IMAGE_FRAGMENT = `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

const MONEY_FRAGMENT = `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`;

const PRODUCT_VARIANT_FRAGMENT = `
  fragment VariantFields on ProductVariant {
    id
    title
    availableForSale
    price { ...MoneyFields }
    compareAtPrice { ...MoneyFields }
    selectedOptions { name value }
  }
`;

// Build metafield identifiers string from our constant
const METAFIELD_IDENTIFIERS = MUBEN_METAFIELDS
  .map((m) => `{ namespace: "${m.namespace}", key: "${m.key}" }`)
  .join("\n      ");

const PRODUCT_CORE_FRAGMENT = `
  fragment ProductCore on Product {
    id
    handle
    title
    description
    descriptionHtml
    productType
    tags
    vendor
    availableForSale
    priceRange {
      minVariantPrice { ...MoneyFields }
      maxVariantPrice { ...MoneyFields }
    }
    images(first: 8) {
      nodes { ...ImageFields }
    }
    variants(first: 10) {
      nodes { ...VariantFields }
    }
    metafields(identifiers: [
      ${METAFIELD_IDENTIFIERS}
    ]) {
      key
      value
      type
    }
  }
`;

// ── Product queries ───────────────────────────────────────────────────────────

export const GET_PRODUCTS = `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetProducts($first: Int!, $after: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ...ProductCore
      }
    }
  }
`;

export const GET_PRODUCT_BY_HANDLE = `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      ...ProductCore
    }
  }
`;

export const GET_PRODUCTS_BY_COLLECTION = `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  ${PRODUCT_CORE_FRAGMENT}

  query GetProductsByCollection($handle: String!, $first: Int!, $after: String) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image { ...ImageFields }
      products(first: $first, after: $after) {
        pageInfo { hasNextPage endCursor }
        nodes { ...ProductCore }
      }
    }
  }
`;

export const GET_ALL_COLLECTIONS = `
  ${IMAGE_FRAGMENT}

  query GetAllCollections($first: Int!) {
    collections(first: $first) {
      nodes {
        id
        handle
        title
        description
        image { ...ImageFields }
      }
    }
  }
`;

// ── Cart mutations ────────────────────────────────────────────────────────────

const CART_LINE_FRAGMENT = `
  fragment CartLineFields on CartLine {
    id
    quantity
    merchandise {
      ... on ProductVariant {
        id
        title
        price { ...MoneyFields }
        product {
          id
          handle
          title
          images(first: 1) { nodes { ...ImageFields } }
        }
      }
    }
    cost {
      totalAmount { ...MoneyFields }
    }
  }
`;

const CART_FRAGMENT = `
  ${MONEY_FRAGMENT}
  ${IMAGE_FRAGMENT}
  ${CART_LINE_FRAGMENT}

  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 50) {
      nodes { ...CartLineFields }
    }
    cost {
      subtotalAmount { ...MoneyFields }
      totalAmount    { ...MoneyFields }
      totalTaxAmount { ...MoneyFields }
    }
  }
`;

export const CART_CREATE = `
  ${CART_FRAGMENT}

  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { ...CartFields }
      userErrors { field message code }
    }
  }
`;

export const CART_LINES_ADD = `
  ${CART_FRAGMENT}

  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message code }
    }
  }
`;

export const CART_LINES_REMOVE = `
  ${CART_FRAGMENT}

  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFields }
      userErrors { field message code }
    }
  }
`;

export const CART_LINES_UPDATE = `
  ${CART_FRAGMENT}

  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFields }
      userErrors { field message code }
    }
  }
`;

export const GET_CART = `
  ${CART_FRAGMENT}

  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`;

// ── Customer account queries ──────────────────────────────────────────────────

export const CUSTOMER_CREATE = `
  mutation CustomerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
        firstName
        lastName
      }
      customerUserErrors {
        field
        message
        code
      }
    }
  }
`;

export const CUSTOMER_ACCESS_TOKEN_CREATE = `
  mutation CustomerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
    customerAccessTokenCreate(input: $input) {
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors {
        field
        message
        code
      }
    }
  }
`;

export const GET_CUSTOMER = `
  query GetCustomer($customerAccessToken: String!) {
    customer(customerAccessToken: $customerAccessToken) {
      id
      email
      firstName
      lastName
      phone
      orders(first: 20) {
        nodes {
          id
          orderNumber
          processedAt
          financialStatus
          fulfillmentStatus
          currentTotalPrice { amount currencyCode }
          lineItems(first: 10) {
            nodes {
              title
              quantity
              variant {
                price { amount currencyCode }
                product { handle }
              }
            }
          }
        }
      }
    }
  }
`;
