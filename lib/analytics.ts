export type AnalyticsEvent = "menu_open"|"menu_category"|"menu_search"|"menu_pdf_open"|"menu_qr_open"|"menu_qr_download"|"menu_share"|"phone_click"|"whatsapp_click"|"directions_click"|"maps_search_click"|"visit_open"|"reservation_enquiry"|"gallery_open"|"gallery_category"|"google_photos_open";
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[])=>void; } }
export function track(event:AnalyticsEvent,parameters:Record<string,string|number>={}) {
 if(typeof window==="undefined"||document.documentElement.dataset.analyticsConsent!=="granted")return;
 if(window.gtag)window.gtag("event",event,parameters);else (window.dataLayer??=[]).push({event,...parameters});
}
