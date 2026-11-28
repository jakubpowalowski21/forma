import type { Metadata } from "next";
import { ArchitecturalShape } from "@/components/ArchitecturalShape";
import { ContactBand, PageIntro } from "@/components/Editorial";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Usługi",
  description: "Architektura budynków, projektowanie wnętrz, koncepcje architektoniczne i konsultacje projektowe.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro label="03 / Usługi">Co<br />projektujemy<span>.</span></PageIntro>
      <div className="wrap service-details">
        {services.map((service, index) => (
          <section className="service-detail" id={service.slug} key={service.slug}>
            <Reveal className="service-detail-grid">
              <div className="service-detail-text">
                <span className="mono tone-accent">0{index + 1} /</span>
                <h2>{service.title}</h2>
                <p>{service.intro}</p>
                <ul>{service.scope.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="service-detail-visual">
                <Photo asset={service.photo} sizes="(max-width: 700px) 94vw, 48vw" />
                <ArchitecturalShape shape={index % 2 ? "plan" : "building"} />
              </div>
            </Reveal>
          </section>
        ))}
      </div>
      <ContactBand href="/proces" label="Poznaj proces">Od pierwszej<br />rozmowy.</ContactBand>
    </>
  );
}
