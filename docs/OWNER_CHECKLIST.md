# Kundan Bagh: information needed for public launch

Prepared 5 December 2026. This checklist is an owner handover document, not website copy.

## What is confirmed

The supplied brief confirms the name **Kundan Bagh**, the tagline **The Dining Courtyard**, its location in **Falna, Rajasthan, India**, and the previous listing name **Papa’s Jawai Restaurant Cafe**. The attached logo is the official asset and is used with its proportions preserved.

The detailed address supplied in the brief is **Ranakpur Road, Shri Sela, Falna, Rajasthan 306701, India**. It remains an internal candidate until matched to the restaurant's actual Google Maps pin. Secondary directory matches do not establish an owner-confirmed pin.

## Send these first

| Information or asset | What to provide | Where it is maintained |
| --- | --- | --- |
| Exact location | Google Maps share link and confirmation that its pin is at the guest entrance; full postal address | `config/business.ts`: `location`, `maps` |
| Telephone | Business-controlled number in international format, including +91 | `business.phone` |
| WhatsApp | Number that accepts restaurant enquiries, with country code; confirm whether same as telephone | `business.whatsapp` |
| Dining hours | Day-by-day opening and closing times, weekly closures, seasonal/holiday exceptions, kitchen cutoff if different | `business.openingHours` |
| Menu | Current PDF or clear photos, categories, dish names, descriptions, prices in INR, applicable charges | `menuCategories`, `business.menuPdfUrl` |
| Dietary information | Confirmed vegetarian/non-vegetarian/vegan labels, allergens, and kitchen cross-contact guidance | Each menu item |
| Restaurant photos | Original ambience, exterior/entrance, interior, food and occasion photos; photographer permission and credit requirements | `galleryPhotos` and `public/images/` |
| Reservations | Confirm whether enquiries are accepted by phone/WhatsApp, party-size limit, service hours and confirmation process | Contact and reservation UI |

The menu and gallery collections currently contain no invented entries. Add only approved records and set their `verified` fields to `true`. A missing diet label means unknown; it does not imply vegetarian. A reservation enquiry is not a confirmed booking.

## Brand and experience approval

- Approve the public introduction and the wording explaining the former name.
- Provide a short genuine story, if desired: why the name was chosen, the people behind it, and what guests can expect. Leave unverified history out.
- Confirm cuisines and facilities individually: parking, step-free access, indoor/outdoor seating, air conditioning, toilets, child seating, group arrangements and payment methods. None is assumed.
- Supply official social profile URLs; do not use accounts that only appear to have a similar name.
- Approve any claim that a dish is popular or signature before applying that label.
- Confirm permission for any guest images or testimonials before publication.

## Google Maps photos, if used

Owner-supplied original photographs are the simplest option. If using Google Places photos, provide a restricted **Places API (New)** key and a verified **Place ID** using the hosting environment settings. Do not paste credentials into the content file or commit them to Git. The implementation and required attribution are explained in `docs/GOOGLE_PLACES.md`.

Maps source images are fetched transiently through the official API. They are not exported to the permanent owner photo collection. Enabling the key can incur Google API charges; set the account's budget and quota controls before turning it on.

## Domain, analytics and public launch

1. Confirm the production domain and its owner. Set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin.
2. Decide who owns the Google Analytics and Search Console properties. Supply genuine measurement and verification IDs only.
3. Agree the privacy contact and the wording of the Privacy and Terms pages for the actual data flow.
4. Confirm the core business details, menu and photo permissions above.
5. Review the mobile website, verify the phone and WhatsApp destinations, and check the entrance pin from an actual device.
6. Approve public access separately from indexing. Hosting access protects the private preview; a robots directive is not an access control.
7. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only for the approved public launch, redeploy, and verify the rendered metadata and sitemap on the live domain.

No business profile edits, Search Console verification or analytics property changes are performed merely by including these fields in the project.

## Tourist route details

The travel section links to regional attractions without claiming a driving distance from the restaurant. To publish route estimates, verify the precise restaurant pin, choose the route to each attraction, record the date and navigation source, and add clear estimates with a traffic caveat. Check these again when road access changes.

## Source record

- Owner-provided build brief and official logo, received 5 December 2026.
- [Rajasthan Tourism: Pali](https://www.tourism.rajasthan.gov.in/pali.html).
- [Rajasthan Tourism: Ranakpur Temple](https://www.tourism.rajasthan.gov.in/content/rajasthan-tourism/en/tourist-destinations/ranakpur-temple.html).
- [Google: noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

