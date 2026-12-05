import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  getPublicPlacesGallery,
  getPlacePhoto,
  isSameOriginRequest,
  parsePhotoRequest,
} from "../lib/google-places.ts";

const originalFetch = globalThis.fetch;
const originalKey = process.env.GOOGLE_PLACES_API_KEY;
const originalPlace = process.env.GOOGLE_PLACE_ID;
const placeId = "ChIJ_test_restaurant_1234";
const testKey = "TEST_SECRET_MUST_STAY_SERVER_SIDE";

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY;
  else process.env.GOOGLE_PLACES_API_KEY = originalKey;
  if (originalPlace === undefined) delete process.env.GOOGLE_PLACE_ID;
  else process.env.GOOGLE_PLACE_ID = originalPlace;
});

function configured() {
  process.env.GOOGLE_PLACES_API_KEY = testKey;
  process.env.GOOGLE_PLACE_ID = placeId;
}

function details(overrides = {}) {
  return {
    googleMapsUri: "https://maps.google.com/?cid=1234",
    photos: [{
      name: `places/${placeId}/photos/PHOTO_REFERENCE`,
      widthPx: 1200,
      heightPx: 800,
      googleMapsUri: "https://www.google.com/maps/contrib/photo1234",
      authorAttributions: [{ displayName: "Example contributor", uri: "https://www.google.com/maps/contrib/example" }],
      ...overrides,
    }],
  };
}

test("missing configuration does not call an upstream service", async () => {
  delete process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_PLACE_ID;
  globalThis.fetch = async () => { throw new Error("Unexpected upstream request"); };
  assert.deepEqual(await getPublicPlacesGallery(), { status: "unconfigured", photos: [] });
});

test("arbitrary source/URL parameters, duplicate parameters and excessive sizes are rejected", () => {
  const version = "a".repeat(64);
  for (const query of [
    `index=0&version=${version}&url=https://127.0.0.1`,
    `index=0&index=1&version=${version}`,
    `index=0&version=${version}&width=4800`,
    `index=-1&version=${version}`,
    `index=0&version=stale`,
  ]) {
    assert.throws(() => parsePhotoRequest(new URL(`https://example.com/api/places-photo?${query}`)), { code: "invalid_request" });
  }
});

test("gallery exposes attribution and same-origin images without API secrets or resource names", async () => {
  configured();
  globalThis.fetch = async (url, options) => {
    assert.equal(new URL(url).origin, "https://places.googleapis.com");
    assert.equal(options.headers["X-Goog-Api-Key"], testKey);
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    return Response.json(details());
  };
  const gallery = await getPublicPlacesGallery();
  assert.equal(gallery.status, "ready");
  assert.equal(gallery.photos.length, 1);
  assert.match(gallery.photos[0].src, /^\/api\/places-photo\?index=0&version=[a-f0-9]{64}&width=1200$/);
  assert.equal(gallery.photos[0].authorAttributions[0].displayName, "Example contributor");
  assert.doesNotMatch(JSON.stringify(gallery), /TEST_SECRET|PHOTO_REFERENCE|places\//);
});

test("photos missing their individual source or complete attribution are withheld", async () => {
  configured();
  globalThis.fetch = async () => Response.json(details({ googleMapsUri: undefined }));
  assert.equal((await getPublicPlacesGallery()).photos.length, 0);
  globalThis.fetch = async () => Response.json(details({ authorAttributions: [{ uri: "javascript:alert(1)" }] }));
  assert.equal((await getPublicPlacesGallery()).photos.length, 0);
});

test("changed attribution refuses the image rather than silently misattributing it", async () => {
  configured();
  globalThis.fetch = async () => Response.json(details());
  const gallery = await getPublicPlacesGallery();
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return Response.json(details({ authorAttributions: [{ displayName: "Different contributor" }] }));
  };
  await assert.rejects(() => getPlacePhoto(new URL(gallery.photos[0].src, "https://example.com")), { code: "stale_photo" });
  assert.equal(calls, 1);
});

test("untrusted CDN URLs never trigger a downstream fetch", async () => {
  configured();
  globalThis.fetch = async () => Response.json(details());
  const gallery = await getPublicPlacesGallery();
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) return Response.json(details());
    if (calls === 2) return Response.json({ photoUri: "http://127.0.0.1/secrets" });
    throw new Error("Unexpected downstream fetch");
  };
  await assert.rejects(() => getPlacePhoto(new URL(gallery.photos[0].src, "https://example.com")), { code: "unavailable" });
  assert.equal(calls, 2);
});

test("fresh resource names are accepted for the same source and keys never reach the media CDN", async () => {
  configured();
  globalThis.fetch = async () => Response.json(details());
  const gallery = await getPublicPlacesGallery();
  let calls = 0;
  globalThis.fetch = async (url, options) => {
    calls += 1;
    if (calls === 1) return Response.json(details({ name: `places/${placeId}/photos/ROTATED_REFERENCE` }));
    if (calls === 2) {
      assert.equal(new URL(url).searchParams.get("skipHttpRedirect"), "true");
      assert.equal(options.headers["X-Goog-Api-Key"], testKey);
      return Response.json({ photoUri: "https://lh3.googleusercontent.com/example" });
    }
    assert.equal(String(url), "https://lh3.googleusercontent.com/example");
    assert.equal(options.headers["X-Goog-Api-Key"], undefined);
    assert.equal(options.redirect, "error");
    return new Response(new Uint8Array([255, 216, 255, 217]), { headers: { "Content-Type": "image/jpeg" } });
  };
  const image = await getPlacePhoto(new URL(gallery.photos[0].src, "https://example.com"));
  assert.equal(image.contentType, "image/jpeg");
  assert.equal(image.body.byteLength, 4);
  assert.equal(calls, 3);
});

test("cross-site browser requests are rejected", () => {
  assert.equal(isSameOriginRequest(new Request("https://restaurant.example/api/places-photos", { headers: { "Sec-Fetch-Site": "cross-site" } })), false);
  assert.equal(isSameOriginRequest(new Request("https://restaurant.example/api/places-photos", { headers: { Origin: "https://unrelated.example" } })), false);
  assert.equal(isSameOriginRequest(new Request("https://restaurant.example/api/places-photos", { headers: { Origin: "https://restaurant.example" } })), true);
});

test("same-origin requests use the public host behind the Next.js proxy", () => {
  const headers = { Host: "restaurant.example", "X-Forwarded-Proto": "https", Origin: "https://restaurant.example", "Sec-Fetch-Site": "same-origin" };
  assert.equal(isSameOriginRequest(new Request("http://localhost:3000/api/places-photos", { headers })), true);
  assert.equal(isSameOriginRequest(new Request("http://localhost:3000/api/places-photos", { headers: { ...headers, Origin: "https://unrelated.example" } })), false);
  assert.equal(isSameOriginRequest(new Request("http://localhost:3000/api/places-photos", { headers: { ...headers, "Sec-Fetch-Site": "cross-site" } })), false);
  assert.equal(isSameOriginRequest(new Request("http://localhost:3000/api/places-photos", { headers: { ...headers, Host: "restaurant.example@unrelated.example" } })), false);
});

test("oversized photo responses are rejected before Vercel's payload limit", async () => {
  configured();
  globalThis.fetch = async () => Response.json(details());
  const gallery = await getPublicPlacesGallery();
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) return Response.json(details());
    if (calls === 2) return Response.json({ photoUri: "https://lh3.googleusercontent.com/example" });
    return new Response(new Uint8Array([1]), { headers: { "Content-Type": "image/jpeg", "Content-Length": String(5 * 1024 * 1024) } });
  };
  await assert.rejects(() => getPlacePhoto(new URL(gallery.photos[0].src, "https://example.com")), { code: "unavailable" });
});
