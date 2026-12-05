import { PageIntro } from "@/components/PageIntro";
import { pageMetadata, breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photography & Font Credits | Kundan Bagh",
  description: "Sources, photographers, licences and image changes for the regional travel photography and typography used on the Kundan Bagh website.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Credits", path: "/credits" },
      ])) }} />
      <PageIntro eyebrow="Credits" title="A place for" accent="every credit." description="The photographs, typography and people behind the details you see on this website." />
      <article className="prose-page section-wrap">
        <p>The photographs below show regional attractions. They do not depict Kundan Bagh’s restaurant, food, interiors or facilities.</p>

        <h2>Jawai Dam</h2>
        <p><a href="https://commons.wikimedia.org/wiki/File:Jawai_Dam.jpg" target="_blank" rel="noopener noreferrer">Jawai Dam</a> · <a href="https://commons.wikimedia.org/wiki/User:Namita07" target="_blank" rel="noopener noreferrer">Namita07</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · Resized and converted to WebP.</p>
        <p>This image shows the Jawai reservoir and its surrounding rocky landscape. The original photograph was resized from 5184 × 3888 to 1200 × 900 pixels, converted to WebP and compressed. No generative fill, recolouring or scene alteration was applied.</p>
        <p>The adapted photograph remains available under Creative Commons Attribution-ShareAlike 4.0 International. The licence applies to this photograph, not automatically to the website code or the owner-provided logo. No endorsement by the photographer is implied.</p>
        <p><a href="/images/jawai.webp">View the adapted Jawai photograph</a></p>

        <h2>Ranakpur Jain Temple</h2>
        <p><a href="https://commons.wikimedia.org/wiki/File:Interior_of_the_Ranakpur_Jain_Temple_(54347948710).jpg" target="_blank" rel="noopener noreferrer">Interior of the Ranakpur Jain Temple</a> · <a href="https://flickr.com/photos/63234672@N04/54347948710" target="_blank" rel="noopener noreferrer">Mustang Joe</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0 Universal</a>.</p>
        <p>The original monochrome photograph shows carved pillars and the temple ceiling. It was resized from 5548 × 3704 to 1200 × 801 pixels, converted to WebP and compressed. No recolouring, generative fill or scene alteration was applied. Attribution is retained to acknowledge its source.</p>
        <p><a href="/images/ranakpur.webp">View the adapted Ranakpur photograph</a></p>

        <h2>The Kundan Bagh logo</h2>
        <p>The official logo was provided by the restaurant owner. Its design and original proportions have been preserved.</p>

        <h2>Typography</h2>
        <p>The website uses self-hosted Cormorant Garamond and Manrope font files. Both are licensed under the SIL Open Font License 1.1, with their copyright notices and full licences included below.</p>
        <ul>
          <li><a href="/fonts/Cormorant-Garamond-OFL.txt">Cormorant Garamond licence</a> — Copyright 2015 the Cormorant Project Authors.</li>
          <li><a href="/fonts/Manrope-OFL.txt">Manrope licence</a> — Copyright 2018 The Manrope Project Authors.</li>
        </ul>

        <h2>Google Maps photographs</h2>
        <p>If Google Maps photographs are displayed, their source links and returned author attributions appear alongside them. Those photographs have separate terms and are not covered by the Creative Commons licences above. See the <a href="/terms">Terms page</a> for the relevant Google links.</p>
      </article>
    </main>
  );
}
