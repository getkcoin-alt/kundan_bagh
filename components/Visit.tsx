"use client";
import {useState} from "react";
import {MapPin,Phone,MessageCircle,Clock} from "lucide-react";
import {business} from "@/config/business";
import {mapsLink,mapsLabel,callLink,whatsappLink,isFutureIndiaVisit} from "@/lib/contact";
import {LocationQr} from "./LocationQr";
import {track} from "@/lib/analytics";
import "./location-qr.css";

export function VisitDetails() {
 const phone=callLink(),whatsapp=whatsappLink();
 const hours=business.openingHours.filter(h=>h.verified);
 return <div className="visit-grid section-wrap"><div className="visit-details"><p className="eyebrow">WE’RE IN {business.location.city.toLocaleUpperCase("en-IN")}</p><h2>Your next<br/><em>gathering place.</em></h2><div className="contact-line"><MapPin size={21} aria-hidden="true"/><div><h3>{business.name}</h3><p>{business.location.verified&&business.location.streetAddress?<>{business.location.streetAddress}<br/></>:null}{business.location.city}, {business.location.region}{business.location.verified&&business.location.postalCode?` ${business.location.postalCode}`:""}<br/>India</p></div></div>{hours.length>0&&<div className="contact-line"><Clock size={21} aria-hidden="true"/><div><h3>Opening hours</h3>{hours.map((h,i)=><p key={i}>{h.days.join(", ")}<br/>{h.opens}–{h.closes}</p>)}</div></div>}{phone&&<div className="contact-line"><Phone size={21} aria-hidden="true"/><div><h3>Talk to the team</h3><a href={phone} data-track="phone_click">{business.phone}</a></div></div>}<div className="button-row"><a className="button button-green" href={mapsLink()} target="_blank" rel="noopener noreferrer" data-track={business.maps.verified?"directions_click":"maps_search_click"}>{mapsLabel()} <MapPin size={16} aria-hidden="true"/></a>{whatsapp&&<a className="button button-outline" href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">WhatsApp <MessageCircle size={16} aria-hidden="true"/></a>}</div>{!business.maps.verified&&<p className="location-note">Please check the restaurant listing in Google Maps before setting off.</p>}{!!business.facilities.length&&<div><h3>At the restaurant</h3><ul>{business.facilities.map(f=><li key={f}>{f}</li>)}</ul></div>}</div>
 <LocationQr/></div>;
}

export function ReservationEnquiry() {
 const [error,setError]=useState("");
 if(!whatsappLink())return null;
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setError("");const form=e.currentTarget;const data=new FormData(form);const name=String(data.get("name")||"").trim();const date=String(data.get("date")||"");const time=String(data.get("time")||"");const guests=Number(data.get("guests"));const note=String(data.get("note")||"").trim();if(name.length<2||name.length>80||!isFutureIndiaVisit(date,time)||!Number.isInteger(guests)||guests<1||guests>30||note.length>500){setError("Please check your name, a future visit date and time in India, and the number of guests.");return;}const text=`Hello Kundan Bagh, I’d like to enquire about a table.\nName: ${name}\nDate: ${date}\nTime: ${time} (India time)\nGuests: ${guests}${note?`\nNote: ${note}`:""}`;const url=whatsappLink(text);if(url){track("reservation_enquiry");window.location.assign(url);}}
 return <section className="reservation-section section-wrap"><div><p className="eyebrow">A TABLE FOR YOU</p><h2>Let’s plan<br/><em>your visit.</em></h2><p>Send the team a table enquiry on WhatsApp. Your reservation is confirmed only when the restaurant replies.</p></div><form onSubmit={submit} className="reservation-form"><label>Your name<input name="name" autoComplete="given-name" required minLength={2} maxLength={80}/></label><div className="form-row"><label>Visit date<input name="date" type="date" min={today} required/></label><label>Time, in India<input name="time" type="time" required/></label></div><label>Number of guests<input type="number" name="guests" min={1} max={30} defaultValue={2} required/></label><label>Anything we should know? <span>(optional)</span><textarea name="note" rows={3} maxLength={500}/></label><p className="form-note">This opens WhatsApp with your details. You choose when to send the message. <a href="/privacy">Privacy</a></p>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button button-green" type="submit">Enquire on WhatsApp <MessageCircle size={17} aria-hidden="true"/></button></form></section>;
}
