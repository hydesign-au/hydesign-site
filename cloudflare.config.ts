import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "hydesign-com-au",
    compatibilityDate: "2026-10-01",
    entrypoint: "@tanstack/react-start/server-entry",
    workersDev: true,
    previewUrls: true,
    placement: { region: "gcp:australia-southeast2" },
    cache: { enabled: true },
    observability: { enabled: true },
    assets: { htmlHandling: "drop-trailing-slash" },
    domains: [
      "staging.hydesign.com.au",
      { hostname: "previews.hydesign.com.au", production: false, previews: true },
    ],
    env: {
      CONTACT_EMAIL: bindings.sendEmail({
        destinationAddress: "signs@hydesign.com.au",
        allowedSenderAddresses: ["no-reply@hydesign.com.au"],
      }),
      ...(isPreview
        ? {
            SHOPIFY_STOREFRONT_DOMAIN: bindings.text("mock.shop"),
            SHOPIFY_STOREFRONT_PUBLIC_ACCESS_TOKEN: bindings.text("foo"),
            TURNSTILE_SECRET_KEY: bindings.text("1x0000000000000000000000000000000AA"),
            TURNSTILE_SITE_KEY: bindings.text("1x00000000000000000000BB"),
          }
        : { INSTAGRAM_BUSINESS_ACCOUNT_ID: bindings.text("17841400057304568") }),
    },
  },
}));
