import {PageIntro} from "@/components/PageIntro";
import {Gallery} from "@/components/Gallery";
import {galleryPhotos} from "@/config/business";
import {isPlacesConfigured} from "@/lib/google-places";
import {pageMetadata,breadcrumbJsonLd,serializeJsonLd} from "@/lib/seo";
export const metadata=pageMetadata({title:"Gallery | Kundan Bagh — The Dining Courtyard",description:"A closer look at Kundan Bagh in Falna, Rajasthan. Official restaurant photography will be shared here as it becomes available.",path:"/gallery"});
export default function GalleryPage(){return <main id="main-content"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Gallery",path:"/gallery"}]))}}/><PageIntro eyebrow="THE GALLERY" title="The details make" accent="the moment." description="A look at the spaces, the flavours and the moments that bring Kundan Bagh to life."/><Gallery photos={galleryPhotos} placesEnabled={isPlacesConfigured()}/></main>;}
