/**
 * Server-only Google Places adapter. Import this module only from server routes.
 * Photo references, signed media URLs and API keys never enter client bundles.
 * No module-level cache: every request obtains fresh Google Places data.
 */

const PLACES_ORIGIN = "https://places.googleapis.com";
const MAX_PHOTOS = 10;
const MAX_JSON_BYTES = 512 * 1024;
// Keep buffered responses below Vercel's 4.5 MB function payload limit.
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 12_000;

export const placesResponseHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "Cloudflare-CDN-Cache-Control": "no-store",
  Pragma: "no-cache",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow, noimageindex",
} as const;

export type PhotoAuthor = {
  displayName: string;
  uri?: string;
  photoUri?: string;
};

export type PublicPlacePhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  googleMapsUri: string;
  flagContentUri?: string;
  authorAttributions: PhotoAuthor[];
};

export type PublicPlacesGallery = {
  status: "ready" | "unconfigured" | "unavailable";
  photos: PublicPlacePhoto[];
  googleMapsUri?: string;
};

type PlacesConfiguration = { apiKey: string; placeId: string };
type FreshPhoto = Omit<PublicPlacePhoto, "src" | "id"> & {
  name: string;
  sourceIndex: number;
};

export class PlacesError extends Error {
  constructor(public readonly code: "unconfigured" | "invalid_request" | "not_found" | "stale_photo" | "unavailable") {
    super(code);
    this.name = "PlacesError";
  }
}

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function httpsUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 16_384) return;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.port) return;
    return parsed.href;
  } catch {
    return;
  }
}

function mediaUrl(value: unknown): string {
  const url = httpsUrl(value);
  if (!url) throw new PlacesError("unavailable");
  const hostname = new URL(url).hostname;
  const allowed = ["googleusercontent.com", "ggpht.com"].some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
  if (!allowed) throw new PlacesError("unavailable");
  return url;
}

function configuration(): PlacesConfiguration | undefined {
  // Read on the server at request time. Never use NEXT_PUBLIC_ for this key.
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();
  if (!apiKey || !placeId || !/^[A-Za-z0-9_-]{10,255}$/.test(placeId)) return;
  return { apiKey, placeId };
}

export function isPlacesConfigured(): boolean {
  return Boolean(configuration());
}

/** Cross-site browser requests are rejected; configure edge rate limits as well. */
export function isSameOriginRequest(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const requestUrl = new URL(request.url);
    // Next.js can use its internal server hostname in Request.url. The Host
    // header identifies the actual request target, including Vercel aliases.
    const host = request.headers.get("host") || requestUrl.host;
    const forwardedProtocol = request.headers.get("x-forwarded-proto");
    const protocol = forwardedProtocol === "http" || forwardedProtocol === "https"
      ? `${forwardedProtocol}:`
      : requestUrl.protocol;
    const target = new URL(`${protocol}//${host}`);
    if (target.username || target.password || target.pathname !== "/" || target.search || target.hash) return false;
    return new URL(origin).origin === target.origin;
  } catch {
    return false;
  }
}

async function boundedBody(response: Response, limit: number): Promise<Uint8Array<ArrayBuffer>> {
  const contentLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > limit) {
    await response.body?.cancel();
    throw new PlacesError("unavailable");
  }
  if (!response.body) throw new PlacesError("unavailable");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      total += chunk.value.byteLength;
      if (total > limit) {
        await reader.cancel();
        throw new PlacesError("unavailable");
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

async function googleJson(url: URL, apiKey: string, fieldMask?: string): Promise<Record<string, unknown>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        ...(fieldMask ? { "X-Goog-FieldMask": fieldMask } : {}),
        Accept: "application/json",
      },
      signal: controller.signal,
      cache: "no-store",
      redirect: "error",
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new PlacesError("unavailable");
    }
    const result = record(JSON.parse(new TextDecoder().decode(await boundedBody(response, MAX_JSON_BYTES))));
    if (!result) throw new PlacesError("unavailable");
    return result;
  } catch {
    // Never expose upstream payloads, request URLs, keys or provider errors.
    throw new PlacesError("unavailable");
  } finally {
    clearTimeout(timer);
  }
}

function parsePhoto(value: unknown, sourceIndex: number, placeId: string): FreshPhoto | undefined {
  const photo = record(value);
  if (!photo || typeof photo.name !== "string" || photo.name.length > 8192) return;
  const prefix = `places/${placeId}/photos/`;
  if (!photo.name.startsWith(prefix) || !/^[A-Za-z0-9_-]+$/.test(photo.name.slice(prefix.length))) return;
  const googleMapsUri = httpsUrl(photo.googleMapsUri);
  // A photo without its individual source link cannot meet the display policy.
  if (!googleMapsUri || !Array.isArray(photo.authorAttributions)) return;
  const width = photo.widthPx;
  const height = photo.heightPx;
  if (typeof width !== "number" || typeof height !== "number" || !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) return;
  const authorAttributions: PhotoAuthor[] = [];
  for (const rawAuthor of photo.authorAttributions) {
    const author = record(rawAuthor);
    if (!author || typeof author.displayName !== "string" || !author.displayName.trim()) return;
    const uri = httpsUrl(author.uri);
    const photoUri = httpsUrl(author.photoUri);
    // Do not partially discard attribution from a malformed response.
    if ((author.uri && !uri) || (author.photoUri && !photoUri)) return;
    authorAttributions.push({ displayName: author.displayName, ...(uri ? { uri } : {}), ...(photoUri ? { photoUri } : {}) });
  }
  const flagContentUri = httpsUrl(photo.flagContentUri);
  return { name: photo.name, sourceIndex, width, height, googleMapsUri, authorAttributions, ...(flagContentUri ? { flagContentUri } : {}) };
}

async function freshPhotos(config: PlacesConfiguration): Promise<{ photos: FreshPhoto[]; googleMapsUri?: string }> {
  const details = await googleJson(new URL(`/v1/places/${config.placeId}`, PLACES_ORIGIN), config.apiKey, "photos,googleMapsUri");
  const photos = Array.isArray(details.photos)
    ? details.photos.slice(0, MAX_PHOTOS).map((photo, index) => parsePhoto(photo, index, config.placeId)).filter((photo): photo is FreshPhoto => Boolean(photo))
    : [];
  const googleMapsUri = httpsUrl(details.googleMapsUri);
  return { photos, ...(googleMapsUri ? { googleMapsUri } : {}) };
}

async function fingerprint(photo: FreshPhoto): Promise<string> {
  // Bind the displayed author and source link to the image. If the current Google
  // response changes, require a gallery refresh instead of misattributing a photo.
  // The individual source URI identifies the photo; its temporary API resource
  // name may rotate even when the source and its attribution remain unchanged.
  const bytes = new TextEncoder().encode(JSON.stringify([photo.googleMapsUri, photo.authorAttributions]));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function getPublicPlacesGallery(): Promise<PublicPlacesGallery> {
  const config = configuration();
  if (!config) return { status: "unconfigured", photos: [] };
  const result = await freshPhotos(config);
  const photos = await Promise.all(result.photos.map(async (photo): Promise<PublicPlacePhoto> => {
    const id = await fingerprint(photo);
    const { name: _name, sourceIndex, ...publicPhoto } = photo;
    return { ...publicPhoto, id, src: `/api/places-photo?index=${sourceIndex}&version=${id}&width=1200` };
  }));
  return { status: "ready", photos, ...(result.googleMapsUri ? { googleMapsUri: result.googleMapsUri } : {}) };
}

export function parsePhotoRequest(url: URL): { index: number; version: string; width: number } {
  const indexValue = url.searchParams.get("index") ?? "";
  const version = url.searchParams.get("version") ?? "";
  const widthValue = url.searchParams.get("width") ?? "1200";
  if (!/^\d$/.test(indexValue) || !/^[a-f0-9]{64}$/.test(version) || !/^\d{3,4}$/.test(widthValue)) throw new PlacesError("invalid_request");
  const index = Number(indexValue);
  const width = Number(widthValue);
  if (index >= MAX_PHOTOS || width < 320 || width > 1600) throw new PlacesError("invalid_request");
  const supported = new Set(["index", "version", "width"]);
  for (const key of url.searchParams.keys()) {
    if (!supported.has(key) || url.searchParams.getAll(key).length !== 1) throw new PlacesError("invalid_request");
  }
  return { index, version, width };
}

export async function getPlacePhoto(url: URL): Promise<{ body: Uint8Array<ArrayBuffer>; contentType: string }> {
  const { index, version, width } = parsePhotoRequest(url);
  const config = configuration();
  if (!config) throw new PlacesError("unconfigured");
  const { photos } = await freshPhotos(config);
  const photo = photos.find((item) => item.sourceIndex === index);
  if (!photo) throw new PlacesError("not_found");
  if (await fingerprint(photo) !== version) throw new PlacesError("stale_photo");
  const media = new URL(`/v1/${photo.name}/media`, PLACES_ORIGIN);
  media.searchParams.set("maxWidthPx", String(width));
  media.searchParams.set("maxHeightPx", "1600");
  media.searchParams.set("skipHttpRedirect", "true");
  const mediaDetails = await googleJson(media, config.apiKey);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    // The URL came from Google, but still restrict its origin before fetching.
    // No API key is forwarded to the media CDN, and no upstream URL is returned.
    const response = await fetch(mediaUrl(mediaDetails.photoUri), {
      signal: controller.signal,
      headers: { Accept: "image/avif,image/webp,image/jpeg,image/png" },
      cache: "no-store",
      redirect: "error",
    });
    if (!response.ok) throw new PlacesError("unavailable");
    const contentType = response.headers.get("content-type")?.split(";")[0].toLowerCase() ?? "";
    if (!["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"].includes(contentType)) {
      await response.body?.cancel();
      throw new PlacesError("unavailable");
    }
    return { body: await boundedBody(response, MAX_IMAGE_BYTES), contentType };
  } catch {
    throw new PlacesError("unavailable");
  } finally {
    clearTimeout(timer);
  }
}
