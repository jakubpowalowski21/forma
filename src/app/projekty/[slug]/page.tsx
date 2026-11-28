import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitecturalShape } from "@/components/ArchitecturalShape";
import { Arrow, LongArrow, TextLink } from "@/components/Arrows";
import { SectionMark } from "@/components/Editorial";
import { Photo } from "@/components/Photo";
import { projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projekty/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return { title: project.name, description: project.description[0] };
}

export default async function ProjectPage({ params }: PageProps<"/projekty/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  const facts = [
    ["Lokalizacja", project.location],
    ["Rok", project.year],
    ["Powierzchnia", `${project.area} m²`],
    ["Typ", project.type],
  ];

  return (
    <article>
      <section className="detail-cover">
        <Photo asset={project.cover} className="detail-cover-photo" sizes="100vw" priority />
        <div className="wrap detail-cover-text">
          <Link className="mono detail-back" href="/projekty"><Arrow direction="right" /> Wszystkie projekty</Link>
          <p className="mono">Realizacja / {project.index} — {project.year}</p>
          <h1>{project.name}</h1>
        </div>
      </section>
      <div className="wrap">
        <dl className="project-facts">
          {facts.map(([label, value]) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <section className="project-concept section-space">
          <div>
            <SectionMark number={project.index}>Koncepcja</SectionMark>
            <h2>{project.heading}</h2>
            {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ArchitecturalShape shape={project.category === "wnetrza" ? "plan" : "building"} />
        </section>
        <section className="detail-gallery" aria-label={`Galeria referencyjna projektu ${project.name}`}>
          <div className="detail-gallery-label">
            <p className="mono">Dokumentacja wizualna</p>
            <p>Projekt fikcyjny. Zdjęcia referencyjne z <a href="https://www.pexels.com/license/">Pexels</a>.</p>
          </div>
          {project.gallery.map((photo, photoIndex) => (
            <figure className={`gallery-frame gallery-frame-${photoIndex + 1}`} key={photo.file}>
              <Photo asset={photo} sizes={photoIndex === 0 || photoIndex === 4 ? "(max-width: 700px) 94vw, 90vw" : "(max-width: 700px) 94vw, 52vw"} />
              <figcaption className="mono"><span>0{photoIndex + 1} / 05</span><a href={`https://www.pexels.com/photo/${photo.pexels}/`} aria-label={`Źródło zdjęcia: ${photo.alt}`}>Pexels <Arrow /></a></figcaption>
            </figure>
          ))}
        </section>
        <div className="section-tail detail-return"><TextLink href="/projekty">Wróć do katalogu</TextLink></div>
      </div>
      <Link href={`/projekty/${nextProject.slug}`} className="next-project">
        <div className="wrap">
          <span className="mono">Następny projekt / {nextProject.index}</span>
          <div><strong>{nextProject.name}</strong><LongArrow /></div>
        </div>
      </Link>
    </article>
  );
}
