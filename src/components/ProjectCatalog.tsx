"use client";

import { useSearchParams } from "next/navigation";
import { projectFilters, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectCatalog({ projects }: { projects: Project[] }) {
  const search = useSearchParams();
  const active = projectFilters.find(({ value }) => value === search.get("typ"))?.value ?? "wszystkie";
  const visible = active === "wszystkie" ? projects : projects.filter(({ category }) => category === active);

  function selectFilter(value: (typeof projectFilters)[number]["value"]) {
    if (value === active) return;
    const url = new URL(window.location.href);
    if (value === "wszystkie") url.searchParams.delete("typ");
    else url.searchParams.set("typ", value);
    window.history.pushState(null, "", url);
  }

  return (
    <>
      <div className="catalog-controls">
        <p className="mono" aria-live="polite">{String(visible.length).padStart(2, "0")} {active === "wszystkie" ? "realizacji" : "wyniki"}</p>
        <div className="catalog-filters" aria-label="Filtr projektów" role="group">
          {projectFilters.map(({ value, label }) => (
            <button type="button" className="mono" key={value} aria-pressed={active === value} onClick={() => selectFilter(value)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="project-grid catalog-grid" aria-label="Wyniki filtrowania">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  );
}
