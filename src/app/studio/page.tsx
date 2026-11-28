import type { Metadata } from "next";
import { ArchitecturalShape } from "@/components/ArchitecturalShape";
import { ContactBand, PageIntro, SectionMark } from "@/components/Editorial";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/data/projects";

export const metadata: Metadata = {
  title: "Studio",
  description: "Poznaj FORMA, niezależną pracownię architektury i wnętrz, oraz jej sposób pracy.",
};

const philosophy = [
  { title: "Człowiek", shape: "plan", text: "Zanim narysujemy pierwszą ścianę, pytamy o zwykły dzień. Interesuje nas, gdzie zostawiasz klucze, jak pracujesz i przy którym stole lubisz usiąść." },
  { title: "Przestrzeń", shape: "building", text: "Rzut sprawdzamy w przekroju i w świetle. Wysokość sufitu, głębokość wnęki i droga do okna mają znaczenie dla odbioru całego wnętrza." },
  { title: "Otoczenie", shape: "context", text: "Każdy projekt jest częścią większego miejsca. Zostawiamy przestrzeń dla drzew, widoków i codziennych tras, które istniały przed projektem." },
] as const;

const team = [
  { name: "Marta Levin", role: "Architektura / koncepcje", photo: photos.portraitOne },
  { name: "Jan Orski", role: "Wnętrza / detale", photo: photos.portraitTwo },
];

export default function StudioPage() {
  return (
    <>
      <PageIntro label="01 / Studio" className="studio-intro">Forma to sposób<br />myślenia<span>.</span></PageIntro>
      <figure className="wrap studio-cover">
        <Photo asset={photos.workspace} sizes="(max-width: 700px) 94vw, 90vw" priority />
        <figcaption className="mono">Pracownia / zdjęcie ilustracyjne</figcaption>
      </figure>
      <section className="section-space studio-history">
        <Reveal className="wrap studio-history-grid">
          <div>
            <SectionMark number="02">Pracownia</SectionMark>
            <h2>Wokół jednego stołu.</h2>
            <p>FORMA powstała jako niezależna pracownia architektoniczna. Pracujemy na styku budynku i wnętrza, dlatego o materiale, świetle i codziennym użytkowaniu rozmawiamy od pierwszego szkicu.</p>
            <p>Łączymy rysunki odręczne, makiety i rozmowy na miejscu. Dzięki temu możemy porównywać decyzje na konkretnych przykładach, zanim trafią do dokumentacji.</p>
          </div>
          <Photo asset={photos.drafting} className="history-photo" />
        </Reveal>
      </section>
      <section className="section-space studio-philosophy technical-grid">
        <div className="wrap">
          <SectionMark number="03">Punkty odniesienia</SectionMark>
          <div className="studio-philosophy-list">
            {philosophy.map(({ title, shape, text }, index) => (
              <Reveal className="studio-philosophy-row" key={title}>
                <span className="mono">0{index + 1} /</span><h2>{title}</h2><p>{text}</p><ArchitecturalShape shape={shape} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space wrap studio-team">
        <SectionMark number="04">Zespół</SectionMark>
        <h2 className="display">Dwie<br />perspektywy<span>.</span></h2>
        <div className="team-grid">
          {team.map(({ name, role, photo }) => (
            <figure key={name}>
              <Photo asset={photo} sizes="(max-width: 700px) 94vw, 42vw" />
              <figcaption><h3>{name}</h3><span className="mono">{role}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="demo-caption">Fikcyjny zespół studia. Portrety ilustracyjne z Pexels.</p>
      </section>
      <ContactBand href="/projekty" label="Zobacz projekty">Zobacz, jak<br />myślimy w praktyce.</ContactBand>
    </>
  );
}
