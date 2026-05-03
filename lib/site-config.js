function normalizePrice(value, fallback) {
  return String(value || fallback).trim();
}

export function getSiteConfig() {
  return {
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || "BaduyClient",
    tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "",
    supportPath: "/support",
    fallbackDownloadUrl: String(process.env.NEXT_PUBLIC_DOWNLOAD_FALLBACK_URL || "").trim(),
    plans: [
      {
        id: "30-days",
        name: "30 days",
        price: normalizePrice(process.env.NEXT_PUBLIC_MONTHLY_PRICE, "1 500 RUB"),
        buyUrl: String(process.env.NEXT_PUBLIC_MONTHLY_BUY_URL || "").trim(),
        featured: false
      },
      {
        id: "1-year",
        name: "1 year",
        price: normalizePrice(process.env.NEXT_PUBLIC_YEARLY_PRICE, "2 500 RUB"),
        buyUrl: String(process.env.NEXT_PUBLIC_YEARLY_BUY_URL || "").trim(),
        featured: true
      },
      {
        id: "lifetime",
        name: "Lifetime",
        price: normalizePrice(process.env.NEXT_PUBLIC_LIFETIME_PRICE, "4 300 RUB"),
        buyUrl: String(process.env.NEXT_PUBLIC_LIFETIME_BUY_URL || "").trim(),
        featured: false
      }
    ]
  };
}
