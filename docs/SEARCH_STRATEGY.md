# Kundan Bagh: search and visitor strategy

Prepared 5 December 2026. This strategy separates implemented foundations from owner tasks and future measurement. It makes no ranking, traffic or AI recommendation guarantees.

## Customer intent and page mapping

| Visitor intent | Page | Content needed | Current publication boundary |
| --- | --- | --- | --- |
| Find Kundan Bagh in Falna | `/` | Clear name, Falna identity, introduction, links to menu and visiting details | Brand and city are confirmed |
| See food and prices | `/menu` | Owner-approved category and dish information, prices, dietary labels | No invented dishes or prices; awaiting approved menu |
| See the dining setting | `/gallery` | Authorized restaurant photos with descriptive text | No substitute venue imagery presented as this restaurant |
| Plan a regional journey | `/explore` | Useful Jawai and Ranakpur information with official sources | No unverified restaurant distances, times or “nearest” claims |
| Call, enquire or navigate | `/visit` | Accurate entrance pin, address, hours and contact methods | Unknown contact/location fields stay hidden |
| Understand data and terms | `/privacy`, `/terms` | Plain explanations of actual services and third parties | Review before enabling new collection/integrations |

Use “Kundan Bagh Falna”, “restaurant in Falna” and “dining in Falna” naturally where the page answers that intent. “Family restaurant”, cuisine phrases, “on Ranakpur Road”, and proximity claims such as “near Jawai safari” require confirmed supporting details before becoming promotional claims. No search-volume or competition figures have been measured for these phrases.

## Implemented discovery foundation

- Descriptive, route-specific metadata helpers, absolute canonicals and Open Graph/social image fields.
- A shared Restaurant entity and WebSite entity, with BreadcrumbList builders for actual page navigation.
- Unknown telephone, precise street address, geographic coordinates, hours, cuisine, price range and review data are omitted from structured data.
- Public content is designed for server-rendered HTML, headings, internal links and readable direct answers.
- The private preview defaults to `noindex`. Its sitemap is empty until indexing is explicitly enabled; the public version advertises a canonical sitemap.

The initial Restaurant data includes a verified city/region/country, but lacks a full address and the remaining owner details. It is not a claim of complete Google LocalBusiness rich-result eligibility. Add the confirmed values and validate the rendered output after launch. [Google's LocalBusiness documentation](https://developers.google.com/search/docs/appearance/structured-data/local-business) defines supported properties and eligibility considerations.

`robots.txt` permits page crawling so a crawler can read `noindex`; API routes are disallowed. The private hosting audience provides actual access protection. [Google distinguishes crawl control from indexing control](https://developers.google.com/search/docs/crawling-indexing/robots/intro).

## AEO, GEO and AI discovery

For this restaurant, useful preparation means a consistent business identity, a real menu, accurate visiting details, useful original photographs, clear answers and maintained source references. A short answer should resolve a real guest question. Do not add speculative FAQ answers to fill space.

Google's current guidance connects generative search visibility to useful original content, sound technical SEO, accurate business details and indexing eligibility. It does not promise that compliant pages will appear. Review the current Search Console controls for inclusion in generative search features when the property is verified. No special AI file or invented schema is required. Source: [Google's guide to generative search optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

Do not create dozens of nearly identical location pages, repeat “best restaurant” claims, or manufacture citations. For ChatGPT, Perplexity and other engines, preserve clean public HTML and legitimate crawl access; measure actual referrals and recommendation appearances instead of assuming inclusion.

## Launch and verification sequence

1. Complete owner approval of the menu, exact location, contacts, hours and media permissions.
2. Set the canonical domain, confirm HTTPS and publish with the intended public audience.
3. Enable indexing, redeploy and inspect page source for canonical, robots and JSON-LD output.
4. Test the live routes and sitemap. Check that unrelated routes return an appropriate not-found result.
5. Verify the domain in Google Search Console; submit its sitemap and inspect the homepage, menu and visit URLs.
6. Validate the completed Restaurant markup using Google's Rich Results Test and review syntax using Schema.org validation. Record errors, warnings and missing information honestly.
7. Link the site and menu from the verified Google Business Profile. Reconcile the previous and new names through the approved profile process.
8. Test conversion events with the real analytics property and review privacy settings before collecting data.

## Measurement plan

Track enquiries as well as traffic. Directions, phone and WhatsApp clicks express intent; they are not proof of a completed restaurant visit or booking. Reservation enquiries require separate confirmation from the team.

| Measure | Purpose | Frequency after launch |
| --- | --- | --- |
| Search Console branded and non-branded queries | Check how visitors find the site | Weekly initially |
| Menu views and category interactions | See whether visitors reach useful dining information | Weekly |
| Directions, phone and WhatsApp clicks | Measure the steps leading toward a visit | Weekly |
| Confirmed bookings/visits recorded by staff | Compare click activity with real business outcomes | Weekly |
| Business Profile calls and direction requests | Understand Maps-origin intent | Monthly |
| Real-user performance and field Core Web Vitals | Catch mobile speed and interaction issues | Monthly and after changes |

No numeric performance score, conversion result or ranking is claimed by this strategy. Actual build, browser and performance results belong in the technical validation report.

## Useful follow-up content

Once factual inputs exist, add a brief first-hand arrival guide with an entrance photograph, accessible route information, seasonal opening updates, and a genuinely useful dining itinerary. Publish additional pages only when each solves a distinct visitor problem. Keep the menu and hours current before expanding the content footprint.
