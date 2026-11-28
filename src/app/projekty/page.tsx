import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactBand, PageIntro } from "@/components/Editorial";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectCatalog } from "@/components/ProjectCatalog";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projekty",
  description: "Katalog projektów FORMA. Domy, wnętrza i obiekty komercyjne z lat 2022–2026.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro label="Katalog / 2022—2026" className="catalog-intro">Projekty<span>.</span></PageIntro>
      <section className="wrap catalog-content" aria-label="Katalog realizacji">
        <p className="catalog-note">Te fikcyjne realizacje ilustrują fotografie referencyjne.</p>
        <Suspense fallback={
          <>
            <div className="catalog-controls"><p className="mono">06 realizacji</p></div>
            <div className="project-grid catalog-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          </>
        }>
          <ProjectCatalog projects={projects} />
        </Suspense>
      </section>
      <ContactBand />
    </>
  );
}
