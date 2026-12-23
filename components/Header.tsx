"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin, BookOpen, Phone, MessageCircle } from "lucide-react";
import { Brand } from "./Brand";
import { business } from "@/config/business";
import { callLink, whatsappLink } from "@/lib/contact";

const links = [{href:"/",label:"Home"},{href:"/#our-story",label:"Our story"},{href:"/menu",label:"Menu"},{href:"/gallery",label:"Gallery"},{href:"/explore",label:"Explore nearby"},{href:"/visit",label:"Contact"}];

export function Header() {
  const path = usePathname();
  const isMenuPage = path === "/menu";
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => { dialog.current?.close(); document.body.style.overflow = ""; toggle.current?.focus(); };
  useEffect(() => { dialog.current?.close(); document.body.style.overflow = ""; }, [path]);
  useEffect(() => () => { document.body.style.overflow = ""; }, []);
  return <>
    <div className={`location-ribbon${isMenuPage ? " menu-location-ribbon" : ""}`}><span>THE DINING COURTYARD</span><span><MapPin size={12} aria-hidden="true"/> {business.location.city.toUpperCase()}, {business.location.region.toUpperCase()}</span></div>
    <header className={`site-header${isMenuPage ? " menu-site-header" : ""}`}>
      <a className="brand-link" href="/" aria-label="Kundan Bagh home"><Brand priority/></a>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.href} href={link.href} aria-current={path===link.href ? "page" : undefined}>{link.label}</a>)}</nav>
      <a className="button button-outline header-cta" href="/visit">Find us <MapPin size={15} aria-hidden="true"/></a>
      <button className="menu-toggle" ref={toggle} type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => {dialog.current?.showModal(); document.body.style.overflow="hidden";}}><Menu size={26}/></button>
    </header>
    <dialog ref={dialog} className="mobile-menu" aria-labelledby="navigation-title" onClose={() => {document.body.style.overflow="";}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
      <div className="mobile-menu-content"><div className="mobile-menu-top"><span id="navigation-title">KUNDAN BAGH</span><button className="icon-button" aria-label="Close navigation" onClick={close}><X/></button></div>
      <nav aria-label="Mobile navigation">{links.map(link=><a href={link.href} key={link.href} onClick={close} aria-current={path===link.href ? "page" : undefined}>{link.label}</a>)}</nav>
      <p>The Dining Courtyard<br/><span>{business.location.city}, {business.location.region}</span></p></div>
    </dialog>
  </>;
}

export function MobileActions() {
  const phone=callLink(), whatsapp=whatsappLink();
  return <nav className="mobile-actions" aria-label="Quick restaurant actions">
    <a href="/menu" data-track="menu_open"><BookOpen size={18} aria-hidden="true"/><span>Menu</span></a>
    {phone && <a href={phone} data-track="phone_click"><Phone size={18} aria-hidden="true"/><span>Call</span></a>}
    {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click"><MessageCircle size={18} aria-hidden="true"/><span>WhatsApp</span></a>}
    <a href="/visit" data-track="visit_open"><MapPin size={18} aria-hidden="true"/><span>Find us</span></a>
  </nav>;
}
