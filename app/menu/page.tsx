import { PageIntro } from "@/components/PageIntro";
import { MenuBrowser } from "@/components/MenuBrowser";
import {menuCategories} from "@/config/business";
import {pageMetadata,breadcrumbJsonLd,serializeJsonLd} from "@/lib/seo";
export const metadata=pageMetadata({title:"Our Menu | Kundan Bagh, Falna",description:"Find the latest online menu updates for Kundan Bagh — The Dining Courtyard in Falna. Confirmed dishes and prices will be published here.",path:"/menu"});
export default function MenuPage(){return <main id="main-content"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Menu",path:"/menu"}]))}}/><PageIntro eyebrow="OUR MENU" title="Good moments begin" accent="at the table." description="A reason to gather. A moment to savour. Discover the menu at Kundan Bagh."/><MenuBrowser categories={menuCategories}/></main>;}
