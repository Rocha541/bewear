export const PRODUCT_IMAGE_REMOTE_HOSTS = [
  "d4lgxe9bm8juw.cloudfront.net",
  "fsc-projects-static.s3.us-east-1.amazonaws.com",
] as const;

export const PRODUCT_IMAGE_REMOTE_PATTERNS = PRODUCT_IMAGE_REMOTE_HOSTS.map(
  (hostname) => ({
    protocol: "https" as const,
    hostname,
  }),
);

export type ProductImageUrlValidationResult =
  | "valid"
  | "invalid-url"
  | "invalid-domain";

export function validateProductImageUrl(
  value: string,
): ProductImageUrlValidationResult {
  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      return "invalid-url";
    }

    return PRODUCT_IMAGE_REMOTE_HOSTS.includes(
      url.hostname as (typeof PRODUCT_IMAGE_REMOTE_HOSTS)[number],
    )
      ? "valid"
      : "invalid-domain";
  } catch {
    return "invalid-url";
  }
}
