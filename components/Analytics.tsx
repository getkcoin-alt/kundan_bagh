"use client";
import { useEffect,useState } from "react";
import { track,type AnalyticsEvent } from "@/lib/analytics";
const STORAGE_KEY="kundan-bagh-analytics-consent";
type ConsentChoice="granted"|"denied"|null;
const deniedConsent={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
const validChoice=(value:string|null):ConsentChoice=>value==="granted"||value==="denied"?value:null;
function withdrawConsent(){
 delete document.documentElement.dataset.analyticsConsent;
 window.gtag?.("consent","update",deniedConsent);
 // A GTM container must map this event to its consent template. Reloading
 // unloads its existing tags even when that template is not configured yet.
 window.dataLayer?.push({event:"analytics_consent_update",analytics_consent:"denied",advertising_consent:"denied"});
}
const events=new Set(["menu_open","menu_category","menu_search","menu_pdf_open","phone_click","whatsapp_click","directions_click","maps_search_click","visit_open","reservation_enquiry","gallery_open","gallery_category","google_photos_open"]);
export function Analytics({gaId,gtmId}:{gaId?:string;gtmId?:string}) {
 const [choice,setChoice]=useState<ConsentChoice>(null),[ready,setReady]=useState(false);
 const ga=gaId&&/^G-[A-Z0-9]+$/.test(gaId)?gaId:null;const gtm=gtmId&&/^GTM-[A-Z0-9]+$/.test(gtmId)?gtmId:null;
 useEffect(()=>{
  try{setChoice(validChoice(localStorage.getItem(STORAGE_KEY)));}catch{/* Browser storage may be unavailable; keep this visit functional. */}setReady(true);
  const sync=(event:StorageEvent)=>{if(event.key!==STORAGE_KEY&&event.key!==null)return;const next=validChoice(event.newValue);if(next!=="granted"&&document.documentElement.dataset.analyticsConsent==="granted"){withdrawConsent();window.location.reload();}else setChoice(next);};
  window.addEventListener("storage",sync);return()=>window.removeEventListener("storage",sync);
 },[]);
 useEffect(()=>{if(choice!=="granted"||(!ga&&!gtm))return;document.documentElement.dataset.analyticsConsent="granted";
  if(document.getElementById("restaurant-analytics"))return;
  window.dataLayer??=[];const script=document.createElement("script");script.id="restaurant-analytics";script.async=true;
  if(gtm){
   // Configure the GTM consent template for these values; no advertising tags
   // should be activated by an analytics-only consent choice.
   window.dataLayer.push({event:"analytics_consent_update",analytics_consent:"granted",advertising_consent:"denied"});window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});script.src=`https://www.googletagmanager.com/gtm.js?id=${gtm}`;
  }
  else{window.gtag=(...args:unknown[])=>{window.dataLayer!.push(args);};window.gtag("consent","default",deniedConsent);window.gtag("consent","update",{...deniedConsent,analytics_storage:"granted"});window.gtag("js",new Date());window.gtag("config",ga,{allow_google_signals:false,allow_ad_personalization_signals:false});script.src=`https://www.googletagmanager.com/gtag/js?id=${ga}`;}
  document.head.appendChild(script);
 },[choice,ga,gtm]);
 useEffect(()=>{const listener=(event:MouseEvent)=>{const el=event.target instanceof Element?event.target.closest<HTMLElement>("[data-track]"):null;const value=el?.dataset.track;if(value&&events.has(value))track(value as AnalyticsEvent);};document.addEventListener("click",listener);return()=>document.removeEventListener("click",listener);},[]);
 const save=(value:Exclude<ConsentChoice,null>)=>{try{localStorage.setItem(STORAGE_KEY,value);}catch{/* Browser storage may be unavailable; keep this visit functional. */}setChoice(value);};
 if(!ready||choice||(!ga&&!gtm))return null;
 return <aside className="consent-banner" aria-label="Optional analytics"><div><strong>A little help improving your visit?</strong><p>With your permission, we use analytics to understand how this website is used. <a href="/privacy">Privacy details</a></p></div><button className="button button-outline" onClick={()=>save("denied")}>No thanks</button><button className="button button-green" onClick={()=>save("granted")}>Allow analytics</button></aside>;
}
export function ResetAnalytics() {
 return <button className="button button-outline" onClick={()=>{try{localStorage.removeItem(STORAGE_KEY);}catch{/* Browser storage may be unavailable; keep this visit functional. */}withdrawConsent();window.location.reload();}}>Reset analytics preference</button>;
}
