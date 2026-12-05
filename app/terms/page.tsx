import { PageIntro } from "@/components/PageIntro";
import { pageMetadata, breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Website Terms | Kundan Bagh, Falna",
  description: "Information about using Kundan Bagh’s website, table enquiries, regional travel content and Google Maps features.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Terms", path: "/terms" },
      ])) }} />
      <PageIntro eyebrow="Terms" title="A few details," accent="clearly shared." description="Helpful information about using the website and planning a visit to Kundan Bagh." />
      <article className="prose-page section-wrap">
        <p>Last updated: 5 December 2026.</p>

        <h2>Restaurant information</h2>
        <p>This website introduces Kundan Bagh — The Dining Courtyard in Falna, Rajasthan. Menu items, prices, opening hours and contact details are published as they are confirmed. Please check with the restaurant about availability and any requirements that are important to your visit.</p>
        <p>Where a Maps link opens a search under the former name, Papa’s Jawai Restaurant Cafe, check the listing before travelling. A search link is not a guarantee of an exact entrance pin.</p>

        <h2>Enquiries and reservations</h2>
        <p>A call or WhatsApp enquiry starts a conversation with the restaurant. Completing an enquiry form or opening a prefilled message does not reserve a table. A reservation is confirmed only when the restaurant replies with confirmation. This website does not take reservation payments.</p>

        <h2>Menu and dietary questions</h2>
        <p>Published menu information is a guide to the restaurant’s current offering. For allergies, dietary restrictions, ingredient questions or preparation requirements, speak with the restaurant before ordering. An omitted dietary label should not be interpreted as a particular dietary claim.</p>

        <h2>Exploring the region</h2>
        <p>The travel section offers background information about regional attractions and links to official tourism sources. Attraction photographs depict those places, not Kundan Bagh. Plan routes, access and timings using current information from the destination or your travel provider.</p>

        <h2>Google Maps features</h2>
        <p>When you use Google Maps features or content provided through this website, the applicable <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Google Terms of Service</a> and <a href="https://www.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps/Google Earth Additional Terms of Service</a> apply to those services. Please also review the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
        <p>Photographs from Google Maps retain their displayed source and author credits. Their appearance here does not transfer ownership or grant permission to copy or redistribute them. Maps content and routes may change; use your judgement and current local information when travelling.</p>

        <h2>Images, branding and links</h2>
        <p>The Kundan Bagh logo is the supplied official brand asset. Other photographs and fonts have their own permissions, described on the <a href="/credits">Credits page</a>. Retain the relevant attribution and licence terms when reusing any asset that permits reuse. A photographer’s credit does not imply an endorsement of the restaurant.</p>
        <p>External websites and services have their own terms and privacy practices. Our <a href="/privacy">Privacy page</a> explains the website’s optional analytics and enquiry flow.</p>

        <h2>Questions</h2>
        <p>For help planning a visit, use a verified contact option on the <a href="/visit">Visit page</a> or speak with the restaurant team.</p>
      </article>
    </main>
  );
}
