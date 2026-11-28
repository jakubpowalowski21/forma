import Link from "next/link";
import { ArchitecturalShape } from "@/components/ArchitecturalShape";
import { Arrow, TextLink } from "@/components/Arrows";
import { ContactBand, SectionMark } from "@/components/Editorial";
import { Photo } from "@/components/Photo";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { photos, projects } from "@/data/projects";
import { services } from "@/data/services";

const principles = [
  { title: "Funkcja.", shape: "plan", text: "Zaczynamy od tego, jak korzystasz z miejsca. Dobry układ ułatwia codzienne czynności i daje swobodę zmian." },
  { title: "Proporcja.", shape: "building", text: "Dobieramy skalę otworów, ścian i przejść tak, by każde pomieszczenie miało własny rytm." },
  { title: "Światło.", shape: "light", text: "Planujemy wnętrza w rytmie dnia. Obserwujemy, gdzie światło zatrzymuje się rano i dokąd dociera wieczorem." },
] as const;

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="wrap">
          <div className="hero-heading">
            <div className="hero-title-block">
              <p className="mono hero-kicker"><span />Independent studio <span className="hero-edition">/ Est. 2026</span></p>
              <h1 className="hero-wordmark" id="home-title">FORMA<sup>®</sup></h1>
            </div>
            <div className="hero-intro">
              <span className="hero-intro-rule" />
              <p>Przestrzeń<br />ma znaczenie<span>.</span></p>
              <span className="hero-intro-copy">Projektujemy przestrzenie,<br />które mają znaczenie.</span>
            </div>
          </div>
          <div className="hero-visual">
            <aside className="hero-rail" aria-label="Architektura i design">
              <div className="hero-drawing"><ArchitecturalShape /></div>
              <span className="mono hero-vertical">Architecture / Design</span>
              <a className="hero-scroll mono" href="#realizacje"><span><Arrow direction="down" /></span>Przewiń w dół</a>
            </aside>
            <div className="hero-figure">
              <figure>
                <Photo asset={photos.pavilion} className="hero-photo" sizes="(max-width: 700px) 96vw, 79vw" priority />
                <figcaption className="mono"><span>Fig. 01 <i /> Pawilon M</span><span>Beton / Światło / Forma</span></figcaption>
              </figure>
              <span className="hero-dot" aria-hidden="true"><span>+</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="manifest section-space">
        <Reveal className="wrap manifest-inner">
          <SectionMark number="02">Filozofia</SectionMark>
          <h2>Nie projektujemy tylko budynków. <em>Projektujemy sposób, w jaki żyjesz.</em></h2>
          <div className="manifest-foot">
            <TextLink href="/studio">Poznaj studio</TextLink>
            <ArchitecturalShape />
          </div>
        </Reveal>
      </section>

      <section id="realizacje" className="work-section section-space">
        <div className="wrap">
          <Reveal className="work-heading">
            <SectionMark number="01">Wybrane realizacje</SectionMark>
            <h2 className="display">Wybrane<br />prace<span>.</span></h2>
            <p className="mono year-range">2022 — 2026</p>
          </Reveal>
          <div className="project-grid selected-grid">
            {projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <div className="section-tail"><TextLink href="/projekty">Wszystkie projekty</TextLink></div>
        </div>
      </section>

      <section className="home-services section-space">
        <div className="wrap">
          <Reveal>
            <SectionMark number="03">Zakres prac</SectionMark>
            <h2 className="display">Co robimy<span>.</span></h2>
          </Reveal>
          <div className="service-list">
            {services.map((service, index) => (
              <Link key={service.slug} className="service-row" href={`/uslugi#${service.slug}`}>
                <span className="mono">0{index + 1}</span><strong>{service.label}</strong>
                <Photo asset={{ ...service.photo, alt: "" }} className="service-preview" sizes="240px" />
                <span className="round-arrow"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="principles section-space technical-grid">
        <div className="wrap">
          <Reveal>
            <SectionMark number="04">Zasady projektu</SectionMark>
            <h2 className="display">Od czego<br />zaczynamy<span>.</span></h2>
          </Reveal>
          <div className="principle-list">
            {principles.map(({ title, shape, text }, index) => (
              <article key={title}>
                <span className="principle-number">0{index + 1}</span>
                <ArchitecturalShape shape={shape} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
