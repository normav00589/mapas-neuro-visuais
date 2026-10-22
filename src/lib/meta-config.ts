export const META_PIXEL_ID = "1120246797191706";

declare global {
  interface Window {
    psicoMeta?: { checkoutUrl: (href: string) => string };
  }
}
