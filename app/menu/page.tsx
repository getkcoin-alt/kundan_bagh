import { BookOpen, Download, IndianRupee } from "lucide-react";
import { MenuBrowser } from "@/components/MenuBrowser";
import { MenuQr, ShareMenuButton } from "@/components/MenuQr";
import { menuCategories } from "@/config/business";
import { MENU_PDF_URL } from "@/config/menu-data";
import { pageMetadata, breadcrumbJsonLd, menuJsonLd, serializeJsonLd } from "@/lib/seo";
import "./menu.css";

export const metadata = pageMetadata({
  title: "Menu | Kundan Bagh, Falna",
  description: "Explore Kundan Bagh’s menu with prices in English and Hindi. Browse thalis, paneer dishes, Indian breads, Chinese favourites, drinks and desserts.",
  path: "/menu",
});

export default function MenuPage() {
  const count = menuCategories.reduce((total, category) => total + category.items.filter(item => item.verified).length, 0);
  return <main id="main-content" className="digital-menu">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([
      breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Menu", path: "/menu" }]),
      menuJsonLd(),
    ]) }} />
    <section className="digital-menu-intro section-wrap" aria-labelledby="menu-title">
      <div>
        <p className="eyebrow">KUNDAN BAGH · THE DINING COURTYARD</p>
        <h1 id="menu-title">What are you<br /><em>craving today?</em></h1>
        <p className="digital-menu-description">A comforting classic, a little something to share, or a sweet finish. Find your favourite.</p>
        <div className="digital-menu-facts"><span><BookOpen size={14} aria-hidden="true" />{count} dishes</span><span><IndianRupee size={14} aria-hidden="true" />Prices in INR</span><span lang="hi">हिंदी + English</span></div>
        <div className="digital-menu-actions">
          <MenuQr />
          <ShareMenuButton />
          <a className="digital-menu-download" href={MENU_PDF_URL} download="Kundan_Bagh_Menu.pdf" data-track="menu_pdf_open"><Download size={18} aria-hidden="true" />Menu PDF</a>
        </div>
      </div>
      <aside className="digital-menu-qr" aria-label="Open this menu on your phone"><MenuQr variant="compact" /></aside>
    </section>
    <MenuBrowser categories={menuCategories} />
  </main>;
}
