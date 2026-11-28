import Link from "next/link";
import { navigation, studioEmail } from "@/data/navigation";
import { Arrow } from "./Arrows";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-info">
          <div>
            <p className="mono footer-label">Pracownia projektowa</p>
            <Link href="/kontakt" className="footer-contact">Porozmawiajmy.<Arrow /></Link>
            <p className="footer-email">{studioEmail}</p>
          </div>
          <nav aria-label="Nawigacja w stopce">
            <p className="mono footer-label">Na stronie</p>
            {navigation.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
          <div className="footer-details">
            <p className="mono footer-label">FORMA® / Polska</p>
            <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
            <span>© 2026 FORMA</span>
          </div>
        </div>
        <Link href="/" className="footer-brand" aria-label="FORMA, strona główna">FORMA<sup>®</sup></Link>
      </div>
    </footer>
  );
}
