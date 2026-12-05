import { PageIntro } from "@/components/PageIntro";
import { ResetAnalytics } from "@/components/Analytics";
import { pageMetadata, breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy | Kundan Bagh, Falna",
  description: "How the Kundan Bagh website handles enquiries, optional analytics, Google Maps features and your choices.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" },
      ])) }} />
      <PageIntro eyebrow="Privacy" title="Your visit." accent="Your choices." description="A straightforward explanation of how this website works with your information." />
      <article className="prose-page section-wrap">
        <p>Last updated: 5 December 2026.</p>

        <h2>Browsing the website</h2>
        <p>You can explore the restaurant information without submitting an enquiry. This website does not maintain a separate customer account or enquiry database. The hosting platform may process technical request information and operational logs to deliver and protect the website. If you are viewing a private preview, its hosting platform may also require sign-in to control access.</p>
        <p>The website’s fonts and owner-provided images are served with the website. Viewing these fonts does not require a request to Google Fonts.</p>

        <h2>Table enquiries and contact links</h2>
        <p>When available, the table enquiry form prepares a WhatsApp message using the name, requested date and time, party size and optional note you enter. Selecting “Enquire on WhatsApp” opens WhatsApp with those details in a prefilled message. You choose whether to send it. The form does not submit your enquiry to a database on this website.</p>
        <p>A WhatsApp link opens an external service, and a call link opens your device’s calling function. Information you share through those services is handled under their own policies and the restaurant’s response process. An enquiry becomes a reservation only when the restaurant confirms it.</p>

        <h2>Optional analytics</h2>
        <p>If analytics is configured, we ask for your permission before loading Google Analytics or a Google Tag Manager container. You can select “No thanks” and continue using the website.</p>
        <p>With your permission, interaction events can help us understand actions such as opening the menu or selecting a phone, WhatsApp or Maps link. The website’s custom interaction events do not include the text you enter in the enquiry form. Google’s services may process technical information such as browser details and online identifiers, as described in the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
        <p>Your analytics preference is stored in this browser until you reset it or clear this website’s stored data. The button below resets the preference and reloads the page. If analytics is configured, you can then choose again. Resetting does not delete information already processed by a provider or clear all previously set cookies; your browser and provider settings offer additional controls.</p>
        <ResetAnalytics />

        <h2>Google Maps and photographs</h2>
        <p>Links labelled “Search Google Maps”, directions links and photograph source links open Google’s services. An embedded Google map, when available, loads only after you select its load button.</p>
        <p>If Google Maps photographs are available, selecting the photograph button asks this website’s server to retrieve current photo information through the official Google Places API. The gallery displays the source and returned author attribution. The website does not maintain a permanent archive of those Google Maps photographs.</p>
        <p>Google Maps features are subject to the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> and the Google terms linked on our <a href="/terms">Terms page</a>.</p>

        <h2>Questions and changes</h2>
        <p>For questions about information you share with the restaurant, use a verified contact method on the <a href="/visit">Visit page</a> or speak with the restaurant team. For information held by a third-party provider, use that provider’s privacy controls and contact options.</p>
        <p>This page will be updated if the website’s services or data handling change.</p>
      </article>
    </main>
  );
}
