"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { navigation } from "@/data/navigation";
import { Arrow } from "./Arrows";

export function FullscreenMenu({ open, pathname, onClose, trigger }: {
  open: boolean;
  pathname: string;
  onClose: () => void;
  trigger: RefObject<HTMLButtonElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function close(restoreFocus: boolean) {
    dialog.current?.close();
    onClose();
    if (restoreFocus) trigger.current?.focus();
  }

  return (
    <dialog id="site-menu" aria-label="Menu główne" ref={dialog} className="full-menu" onCancel={(event) => { event.preventDefault(); close(true); }}>
      <div className="menu-content wrap">
        <div className="menu-top">
          <Link className="wordmark" href="/" aria-label="FORMA, strona główna" onNavigate={() => close(false)}>FORMA<sup>®</sup></Link>
          <button type="button" className="menu-button mono" onClick={() => close(true)}>Zamknij <span aria-hidden="true">×</span></button>
        </div>
        <nav className="menu-links" aria-label="Nawigacja główna">
          {navigation.map(({ href, label }, index) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} onNavigate={() => close(false)} onClick={() => { if (pathname === href) close(true); }}>
                <span className="mono">0{index + 1}</span><strong>{label}</strong><Arrow />
              </Link>
            );
          })}
        </nav>
        <p className="menu-bottom mono">Architecture / Space / Design</p>
      </div>
    </dialog>
  );
}
