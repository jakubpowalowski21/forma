import Link from "next/link";
import { LongArrow } from "./Arrows";

export function SectionMark({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="section-mark mono"><span>{number}</span><span className="mark-slash">/</span>{children}</p>;
}

export function PageIntro({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`page-intro wrap ${className}`}>
      <p className="mono intro-label">{label}</p>
      <h1 className="display">{children}</h1>
    </section>
  );
}

export function ContactBand({ href = "/kontakt", label = "Porozmawiajmy o projekcie", children }: {
  href?: string;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="contact-band">
      <div className="wrap">
        <h2>{children ?? <>Masz przestrzeń.<br />My mamy pomysł.</>}</h2>
        <Link href={href} className="band-link"><span className="mono">{label}</span><LongArrow /></Link>
      </div>
    </section>
  );
}
