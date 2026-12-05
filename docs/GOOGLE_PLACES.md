# Google Maps photography integration

## Current status

The official Places API integration is implemented but inactive until the owner supplies a verified Google Place ID and a server API key. No Google Maps photographs have been imported, scraped or stored. The existing logo is an owner-supplied asset and is separate from Google Maps content.

## Owner setup

1. Confirm that the Place ID belongs to this restaurant, including the transition from Papa’s Jawai Restaurant Cafe to Kundan Bagh. A similar name or an approximate address is not sufficient.
2. Enable billing and **Places API (New)** in the owner's Google Cloud project. Review the current API pricing and set an appropriate quota and billing alerts.
3. Create a server key restricted to the required Places API. Apply an application restriction compatible with the actual hosting setup. Server IP restrictions require stable outbound IPs; a shared Cloudflare Worker does not automatically supply a dedicated outbound IP. Do not put this key in browser code or use a browser referrer restriction for server requests.
4. Set these production environment variables as secrets/configuration and deploy again:

   ```dotenv
   GOOGLE_PLACES_API_KEY=
   GOOGLE_PLACE_ID=
   ```

5. Keep Terms of Use and Privacy Policy links accessible and include the applicable Google terms/privacy links before activating the integration.
6. Confirm the complete photo and attribution display with the owner. Verify both a thumbnail and the enlarged lightbox on mobile.

## Request flow

`GET /api/places-photos` requests fresh Place Details using the `photos,googleMapsUri` field mask. It returns one of:

```ts
{
  status: "ready" | "unconfigured" | "unavailable";
  photos: Array<{
    id: string;
    src: string;
    width: number;
    height: number;
    googleMapsUri: string;
    flagContentUri?: string;
    authorAttributions: Array<{
      displayName: string;
      uri?: string;
      photoUri?: string;
    }>;
  }>;
  googleMapsUri?: string;
}
```

An unconfigured deployment returns an empty array without making an upstream request. A configured listing with no eligible photos returns `ready` with an empty array. An upstream failure returns HTTP 503 and `unavailable`, without exposing provider error text.

`src` points to `/api/places-photo?index=N&version=FINGERPRINT&width=1200`. The image endpoint fetches current Place Details, validates the photo's source and attribution fingerprint, requests media from Google's official endpoint, and returns the bounded image bytes. The URL never includes a key or Google photo resource name. If the photo order or attribution has changed, it returns HTTP 409; refresh the gallery metadata before retrying. It does not silently show a differently attributed photograph.

## Display contract

- Request gallery data on user interaction, and load images on demand. Do not fetch all photos at build time or place these responses in a service worker cache.
- Keep Google Maps photos visually separate from owner-supplied photographs.
- Link each image to the **individual `googleMapsUri` returned for that image**. The top-level place link does not replace the individual source link.
- Show every returned `authorAttributions` entry beside its photograph. The enlarged view should include available name, profile link and avatar. Do not render attribution strings as HTML.
- Keep Google Maps attribution visible in the same container. Prefer the official logo asset; a compact interface may use the exact text `Google Maps`, `translate="no"`, a normal-weight sans serif font, 12–16px, normal letter spacing and a legible white, black or gray color.
- An optional report link may use `flagContentUri`; the individual source link also exposes Google's reporting flow.
- Do not optimize these photo URLs through `next/image`, mirror them into `/public`, persist them to object storage, or include them in a generated social image. Use a normal image element with dimensions and lazy loading where appropriate.
- Keep live response data only in temporary page state. Do not place it in localStorage, IndexedDB, a database, analytics events or application logs.

## Security and operational limits

Only the configured restaurant can be queried. Client-supplied URLs, Place IDs and resource names are rejected. The image width is limited to 320–1600px, each upstream operation has a 12-second timeout, JSON responses are bounded to 512KiB and images to 8MiB. Media requests accept HTTPS Google image CDN hosts only and reject redirects and non-image content. No API key is forwarded to that CDN.

All API responses set private/no-store headers, including CDN headers, and exclude indexing. Cross-site browser calls are rejected; this is a hotlink reduction measure, not authentication or a complete quota control. Configure production edge rate limiting for both endpoints and a Google API quota suitable for the expected traffic. This implementation deliberately does not cache restricted Google content to reduce billing.

Secrets are read at request time from server `process.env`, supported by the project's Node-compatible Worker runtime. When migrating to another host, configure the same server variables there. Avoid `NEXT_PUBLIC_` prefixes.

## Validation scope

Focused automated tests exercise missing credentials, rejected arbitrary requests, safe response shaping, changing attribution, allowed media origins and secret handling with simulated upstream responses. They do not establish that this restaurant's Google profile or production credentials are correct. Live Google calls, billing access, photo permissions and final attribution must be checked after owner configuration.

## Official references

- [Place Photos (New)](https://developers.google.com/maps/documentation/places/web-service/place-photos): request construction, fresh photo names, image dimensions and on-demand loading.
- [Places API policies and attributions](https://developers.google.com/maps/documentation/places/web-service/policies): caching restrictions, Google Maps branding, author/source attribution and public policies.
- [Photo media REST method](https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places.photos/getMedia): JSON media lookup with `skipHttpRedirect`.
- [Photo and AuthorAttribution fields](https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places#Photo): source links, author details and report links.

Documentation checked on 5 December 2026. Recheck the official terms and implementation requirements when activating or changing the integration.
