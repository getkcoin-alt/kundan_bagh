"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, QrCode, Share2, X } from "lucide-react";
import { MENU_PUBLIC_URL } from "@/config/menu-data";
import { track } from "@/lib/analytics";
import "./menu-qr.css";

const QR_IMAGE = "/menu/kundan-bagh-menu-qr.svg";
const QR_DOWNLOAD = "/menu/kundan-bagh-menu-qr.png";

export function MenuQr({ variant = "button" }: { variant?: "button" | "card" | "compact" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const scrollLocked = useRef(false);
  const titleId = useId();
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    previousOverflow.current = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
    scrollLocked.current = true;
    track("menu_qr_open");
  };
  const restore = () => {
    document.body.style.overflow = previousOverflow.current;
    scrollLocked.current = false;
    trigger.current?.focus();
  };
  useEffect(() => () => {
    if (scrollLocked.current) document.body.style.overflow = previousOverflow.current;
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MENU_PUBLIC_URL);
      setCopied(true);
      setCopyMessage("Menu link copied. Share it with your table.");
      track("menu_share", { method: "copy" });
    } catch {
      setCopyMessage("You can select and copy the menu link shown below.");
    }
  };

  return <>
    {variant === "button" ? (
      <button className="menu-qr-trigger" type="button" ref={trigger} onClick={open} aria-haspopup="dialog">
        <QrCode size={18} aria-hidden="true" /> Show menu QR
      </button>
    ) : (
      <div className={`menu-qr-card menu-qr-card-${variant}`}>
        <p className="menu-qr-kicker">THE MENU, IN YOUR HAND</p>
        <button className="menu-qr-image-button" ref={trigger} type="button" onClick={open} aria-haspopup="dialog" aria-label="Enlarge the menu QR code">
          <img src={QR_IMAGE} width={240} height={240} alt="Scan this QR code to open the Kundan Bagh menu on your phone" loading="lazy" />
        </button>
        <h3>Scan. Choose. Savour.</h3>
        <p>Point your phone camera at the code.<br />Your menu opens instantly.</p>
        {variant === "card" ? <a className="button button-green" href="/menu" data-track="menu_open">View menu <ArrowUpRight size={17} aria-hidden="true" /></a> : null}
      </div>
    )}
    <dialog className="menu-qr-dialog" ref={dialog} aria-labelledby={titleId} onClose={restore} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="menu-qr-sheet">
        <button className="menu-qr-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close menu QR"><X size={23} aria-hidden="true" /></button>
        <p className="menu-qr-kicker">KUNDAN BAGH · THE DINING COURTYARD</p>
        <h2 id={titleId}>A menu worth sharing.</h2>
        <p className="menu-qr-hindi" lang="hi">स्कैन करके मेन्यू देखें</p>
        <img className="menu-qr-large" src={QR_IMAGE} width={320} height={320} alt="QR code for www.kundanbagh.com/menu" />
        <a className="menu-qr-url" href={MENU_PUBLIC_URL}>www.kundanbagh.com/menu</a>
        <p className="menu-qr-hint">Scan with your phone camera, or open the link above.</p>
        <div className="menu-qr-sheet-actions">
          <a className="button button-green" href={QR_DOWNLOAD} download="Kundan_Bagh_Menu_QR.png" onClick={() => track("menu_qr_download")}><Download size={17} aria-hidden="true" /> Save QR</a>
          <button className="button button-outline" type="button" onClick={copy}>{copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}{copied ? "Copied" : "Copy link"}</button>
        </div>
        <p className="menu-qr-copy-status" role="status">{copyMessage}</p>
      </div>
    </dialog>
  </>;
}

export function ShareMenuButton() {
  const [message, setMessage] = useState("");
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Kundan Bagh Menu", text: "Find something lovely at The Dining Courtyard.", url: MENU_PUBLIC_URL });
        track("menu_share", { method: "native" });
      } else {
        await navigator.clipboard.writeText(MENU_PUBLIC_URL);
        setMessage("Menu link copied");
        track("menu_share", { method: "copy" });
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setMessage("Open Show menu QR to copy the link.");
    }
  };
  return <span className="menu-share-wrap"><button className="menu-qr-trigger" type="button" onClick={share}><Share2 size={18} aria-hidden="true" /> Share menu</button><span className="menu-share-status" role="status">{message}</span></span>;
}
