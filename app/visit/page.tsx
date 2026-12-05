import {PageIntro} from "@/components/PageIntro";
import {VisitDetails,ReservationEnquiry} from "@/components/Visit";
import {Faq} from "@/components/Faq";
import {pageMetadata,breadcrumbJsonLd,serializeJsonLd} from "@/lib/seo";
export const metadata=pageMetadata({title:"Find Us in Falna | Kundan Bagh — The Dining Courtyard",description:"Plan your visit to Kundan Bagh — The Dining Courtyard in Falna, Rajasthan, previously Papa’s Jawai Restaurant Cafe. Find the restaurant on Google Maps.",path:"/visit"});
export default function VisitPage(){return <main id="main-content"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Visit",path:"/visit"}]))}}/><PageIntro eyebrow="COME FIND US" title="Make time for" accent="a little togetherness." description="A meal with your favourite people. A pause in your journey. We look forward to seeing you in Falna."/><VisitDetails/><ReservationEnquiry/><Faq/></main>;}
