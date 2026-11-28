import type { Metadata } from "next";
import { ArchitecturalShape } from "@/components/ArchitecturalShape";
import { ContactForm } from "@/components/ContactForm";
import { SectionMark } from "@/components/Editorial";
import { studioEmail } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Opowiedz nam o swoim projekcie. Skontaktuj się ze studiem architektonicznym FORMA.",
};

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <SectionMark number="05">Kontakt</SectionMark>
          <h1>Porozmawiajmy<br />o przestrzeni<span>.</span></h1>
          <p>Opowiedz, nad czym pracujesz. Na początek wystarczy kilka zdań o miejscu i o tym, czego potrzebujesz.</p>
          <div className="contact-address">
            <span className="mono">E-mail studia</span>
            {studioEmail.endsWith(".example") ? <span>{studioEmail} <small>(adres przykładowy)</small></span> : <a href={`mailto:${studioEmail}`}>{studioEmail}</a>}
          </div>
          <ArchitecturalShape />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
