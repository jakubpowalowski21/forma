"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { FullscreenMenu } from "./FullscreenMenu";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link className="wordmark" href="/" aria-label="FORMA, strona główna">FORMA<sup>®</sup></Link>
        <span className="header-label mono">Architecture studio<span className="header-label-line" /></span>
        <button ref={trigger} className="menu-button mono" type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-haspopup="dialog" aria-controls="site-menu">
          Menu <span aria-hidden="true">+</span>
        </button>
      </div>
      <FullscreenMenu open={open} pathname={pathname} onClose={() => setOpen(false)} trigger={trigger} />
    </header>
  );
}
