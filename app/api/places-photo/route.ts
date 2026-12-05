import { getPlacePhoto, isSameOriginRequest, PlacesError, placesResponseHeaders } from "@/lib/google-places";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(request: Request): Promise<Response> {
  if (!isSameOriginRequest(request)) {
    return new Response(null, { status: 403, headers: placesResponseHeaders });
  }
  try {
    const photo = await getPlacePhoto(new URL(request.url));
    return new Response(photo.body, {
      headers: { ...placesResponseHeaders, "Content-Type": photo.contentType, "Content-Length": String(photo.body.byteLength) },
    });
  } catch (error) {
    const statuses = { invalid_request: 400, unconfigured: 503, not_found: 404, stale_photo: 409, unavailable: 503 } as const;
    return new Response(null, {
      status: error instanceof PlacesError ? statuses[error.code] : 503,
      headers: placesResponseHeaders,
    });
  }
}
