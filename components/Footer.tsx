import { Brand, Ornament } from "./Brand";
import { business } from "@/config/business";
import { mapsLink, mapsLabel, callLink, whatsappLink } from "@/lib/contact";

export function Footer() {
 const phone=callLink(), whatsapp=whatsappLink();
 return <footer className="site-footer">
  <div className="footer-top"><div className="footer-brand"><a href="/" aria-label="Kundan Bagh home"><Brand/></a><p>A little time. Good company.<br/>A place at the table.</p></div>
  <div><p className="eyebrow">DISCOVER</p><nav aria-label="Footer navigation"><a href="/#our-story">Our story</a><a href="/menu">Our menu</a><a href="/gallery">The gallery</a><a href="/explore">Explore Rajasthan</a></nav></div>
  <div><p className="eyebrow">COME FIND US</p><p>{business.location.verified&&business.location.streetAddress&&<>{business.location.streetAddress}<br/></>}{business.location.city}, {business.location.region}{business.location.verified&&business.location.postalCode?` ${business.location.postalCode}`:""}<br/>India</p><a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="text-link" data-track={business.maps.verified ? "directions_click" : "maps_search_click"}>{mapsLabel()}</a>{phone&&<a href={phone} data-track="phone_click">{business.phone}</a>}{whatsapp&&<a href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">Chat on WhatsApp</a>}</div>
  </div><Ornament/>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} Kundan Bagh. The Dining Courtyard.</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/credits">Image credits</a></div></div>
 </footer>;
}
