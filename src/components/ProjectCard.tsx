import Link from "next/link";
import type { Project } from "@/data/projects";
import { Arrow } from "./Arrows";
import { Photo } from "./Photo";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/projekty/${project.slug}`} className="project-card-link">
        <Photo asset={project.cover} className="project-photo" sizes="(max-width: 700px) 94vw, 56vw" />
        <div className="project-card-info">
          <span className="mono card-index">{project.index} /</span>
          <div>
            <h3>{project.name}</h3>
            <p className="mono">{project.type} <span>·</span> {project.year}</p>
          </div>
          <span className="round-arrow"><Arrow /></span>
        </div>
      </Link>
    </article>
  );
}
