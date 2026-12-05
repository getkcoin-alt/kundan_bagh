import { getPublicPlacesGallery, isSameOriginRequest, placesResponseHeaders } from "@/lib/google-places";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(request: Request): Promise<Response> {
  if (!isSameOriginRequest(request)) {
    return Response.json({ status: "unavailable", photos: [] }, { status: 403, headers: placesResponseHeaders });
  }
  try {
    return Response.json(await getPublicPlacesGallery(), { headers: placesResponseHeaders });
  } catch {
    return Response.json({ status: "unavailable", photos: [] }, { status: 503, headers: placesResponseHeaders });
  }
}
