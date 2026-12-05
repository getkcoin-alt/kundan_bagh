import { business } from "@/config/business";

function googleMapsUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const allowed = ["google.com", "www.google.com", "maps.google.com", "google.co.in", "www.google.co.in", "maps.app.goo.gl", "goo.gl"];
    return url.protocol === "https:" && !url.username && !url.password && !url.port && allowed.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

function verifiedMapsLink(): string | null {
  if (!business.maps.verified) return null;
  if (business.maps.placeId && /^[A-Za-z0-9_-]{10,255}$/.test(business.maps.placeId)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.name)}&destination_place_id=${encodeURIComponent(business.maps.placeId)}`;
  }
  return googleMapsUrl(business.maps.url);
}

export function mapsLink() {
  return verifiedMapsLink() || googleMapsUrl(business.maps.searchUrl) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.previousName || business.name} ${business.location.city} ${business.location.region}`)}`;
}
export function mapsLabel() { return verifiedMapsLink() ? "Get directions" : "Search Google Maps"; }

export function mapsEmbedUrl(): string | null {
  if (!business.maps.verified) return null;
  const value = googleMapsUrl(business.maps.embedUrl);
  if (!value) return null;
  const url = new URL(value);
  return ["www.google.com", "google.com", "www.google.co.in", "google.co.in"].includes(url.hostname) && /^\/maps\/embed(?:\/|$)/.test(url.pathname) ? value : null;
}

function internationalNumber(value: string | null): string | null {
  if (!value) return null;
  const number = value.replace(/[\s().-]/g, "");
  // Configuration must include the country code. Reject labels and partial
  // placeholders instead of silently turning them into a live contact link.
  return /^\+?[1-9]\d{7,14}$/.test(number) ? number.replace(/^\+/, "") : null;
}

export function whatsappLink(message = "Hello Kundan Bagh, I would like to ask about visiting the restaurant.") {
  const number = internationalNumber(business.whatsapp);
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}
export function callLink() {
  const number = internationalNumber(business.phone);
  return number ? `tel:+${number}` : null;
}

export function isFutureIndiaVisit(date: string, time: string, now = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  const [year, month, day] = date.split("-").map(Number);
  const calendar = new Date(Date.UTC(year, month - 1, day));
  if (calendar.getUTCFullYear() !== year || calendar.getUTCMonth() !== month - 1 || calendar.getUTCDate() !== day) return false;
  const timestamp = Date.parse(`${date}T${time}:00+05:30`);
  return Number.isFinite(timestamp) && timestamp > now.getTime();
}
