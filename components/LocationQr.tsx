"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Download, Map, MapPin, QrCode } from "lucide-react";
import { business } from "@/config/business";
import { mapsEmbedUrl, mapsLink } from "@/lib/contact";
import { Botanical } from "./Brand";

const LOCATION_QR_IMAGE = "/location/kundan-bagh-location-qr.svg";
const LOCATION_QR_DOWNLOAD = "/location/kundan-bagh-location-qr.png";

export function LocationQr() {
  const [mapVisible, setMapVisible] = useState(false);
  const panelId = useId();
  const titleId = useId();
  const embed = mapsEmbedUrl();
  const directions = mapsLink();

  return <section className="location-qr-card" aria-labelledby={titleId}>
    <Botanical className="location-qr-botanical" />
    <div className="location-qr-panel">
      <p className="location-qr-kicker">{business.name} · The Dining Courtyard</p>
      <h3 id={titleId}>{mapVisible ? "Find your way here." : "Scan for directions"}</h3>
      <p className="location-qr-description">{mapVisible ? "Explore the map, or open Google Maps for directions." : "Point your phone camera at the code to find us on Google Maps."}</p>

      <div className="location-qr-view" id={panelId}>
        {mapVisible && embed ? <div className="location-qr-map">
          <iframe title={`${business.name} location on Google Maps`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div> : <a className="location-qr-image-link" href={directions} target="_blank" rel="noopener noreferrer" aria-label={`Open ${business.name} in Google Maps`} data-track={business.maps.verified ? "directions_click" : "maps_search_click"}>
          <img src={LOCATION_QR_IMAGE} width={320} height={320} alt={`Scan this location QR code to find ${business.name} on Google Maps`} loading="lazy" />
        </a>}
      </div>

      <p className="location-qr-place"><MapPin size={14} aria-hidden="true" />{business.location.city}, {business.location.region}</p>
      <div className="location-qr-actions">
        <a className="button button-green location-qr-open" href={directions} target="_blank" rel="noopener noreferrer" data-track={business.maps.verified ? "directions_click" : "maps_search_click"}>Open Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="location-qr-save" href={LOCATION_QR_DOWNLOAD} download="Kundan_Bagh_Location_QR.png"><Download size={16} aria-hidden="true" />Save location QR</a>
      </div>
      {embed ? <button className="location-qr-view-toggle" type="button" onClick={() => setMapVisible(visible => !visible)} aria-pressed={mapVisible} aria-controls={panelId}>
        {mapVisible ? <QrCode size={16} aria-hidden="true" /> : <Map size={16} aria-hidden="true" />}{mapVisible ? "Show location QR" : "Load Google Map"}
      </button> : null}
    </div>
  </section>;
}
