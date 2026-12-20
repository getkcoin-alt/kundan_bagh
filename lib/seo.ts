import type { Metadata } from "next";
import { business, galleryPhotos, menuCategories } from "@/config/business";

const previewOrigin = "https://kundan-bagh-dining-courtyard.foxypeanut.chatgpt.site";

function normaliseOrigin(value: string | undefined): string {
  if (!value) return previewOrigin;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.hostname !== "localhost") return previewOrigin;
    return url.origin;
  } catch {
    return previewOrigin;
  }
}

export const siteUrl = normaliseOrigin(process.env.NEXT_PUBLIC_SITE_URL);
// Deployment privacy is a separate hosting control. noindex is not authentication.
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteUrl}/`).toString();
}

type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
};

export function pageMetadata({ title, description, path = "/", noIndex = false }: PageMetadataInput): Metadata {
  const index = allowIndexing && !noIndex;
  const canonical = absoluteUrl(path);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: business.name,
    alternates: { canonical },
    robots: {
      index,
      follow: index,
      googleBot: { index, follow: index, "max-image-preview": "large" },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      title,
      description,
      url: canonical,
      images: [{
        url: absoluteUrl(business.logo.src),
        width: business.logo.width,
        height: business.logo.height,
        alt: business.logo.alt,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(business.logo.src)],
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

type JsonLd = Record<string, unknown>;

export function restaurantJsonLd(): JsonLd {
  const address: JsonLd = {
    "@type": "PostalAddress",
    addressLocality: business.location.city,
    addressRegion: business.location.region,
    addressCountry: "IN",
  };
  if (business.location.verified) {
    if (business.location.streetAddress) address.streetAddress = business.location.streetAddress;
    if (business.location.postalCode) address.postalCode = business.location.postalCode;
  }

  const restaurant: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": absoluteUrl("/#restaurant"),
    name: business.name,
    alternateName: business.previousName,
    description: business.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl(business.logo.src),
    address,
  };
  if (business.phone) restaurant.telephone = business.phone;
  if (business.email) restaurant.email = business.email;
  if (business.cuisines.length) restaurant.servesCuisine = business.cuisines;
  if (business.priceRange) restaurant.priceRange = business.priceRange;
  if (business.socialProfiles.length) restaurant.sameAs = business.socialProfiles;
  if (business.maps.verified && business.maps.url) restaurant.hasMap = business.maps.url;
  if (business.location.verified && business.location.latitude !== null && business.location.longitude !== null) {
    restaurant.geo = {
      "@type": "GeoCoordinates",
      latitude: business.location.latitude,
      longitude: business.location.longitude,
    };
  }
  const hours = business.openingHours.filter((item) => item.verified);
  if (hours.length) {
    restaurant.openingHoursSpecification = hours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.days.map((day) => `https://schema.org/${day}`),
      opens: item.opens,
      closes: item.closes,
    }));
  }
  const hasMenu = menuCategories.some((category) => category.verified && category.items.some((item) => item.verified));
  if (hasMenu || business.menuPdfUrl) restaurant.hasMenu = absoluteUrl(hasMenu ? "/menu" : business.menuPdfUrl!);
  const images = galleryPhotos.filter((photo) => photo.verified).map((photo) => absoluteUrl(photo.src));
  if (images.length) restaurant.image = images;
  return restaurant;
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: business.name,
    alternateName: `${business.name} — ${business.tagline}`,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": absoluteUrl("/#restaurant") },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function menuJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": absoluteUrl("/menu#menu"),
    name: "Kundan Bagh Menu",
    url: absoluteUrl("/menu"),
    inLanguage: ["en-IN", "hi-IN"],
    hasMenuSection: menuCategories.filter(category => category.verified).map(category => ({
      "@type": "MenuSection",
      name: category.name,
      hasMenuItem: category.items.filter(item => item.verified).map(item => ({
        "@type": "MenuItem",
        name: item.name,
        ...(item.nameHi ? { alternateName: item.nameHi } : {}),
        ...(item.description ? { description: item.description } : {}),
        offers: { "@type": "Offer", price: item.price, priceCurrency: item.currency },
      })),
    })),
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
