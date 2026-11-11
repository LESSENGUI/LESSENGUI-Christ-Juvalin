import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { createPageMetadata, SITE_URL } from "@/lib/site-seo";
import { projectCaseStudies } from "@/lib/project-cases";

export function generateStaticParams() {
  return projectCaseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectCaseStudies.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return createPageMetadata({
    title: `${project.title} | Projets`,
    description: project.summary,
    pathname: `/projets/${project.slug}`,
  });
}

function ProjectList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="projects-detail-block">
      <h2>{title}</h2>
      <ul className="projects-detail-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projectCaseStudies.findIndex(
    (item) => item.slug === slug,
  );

  if (projectIndex < 0) {
    notFound();
  }

  const project = projectCaseStudies[projectIndex];
  const previousProject =
    projectCaseStudies[
      (projectIndex - 1 + projectCaseStudies.length) %
        projectCaseStudies.length
    ];
  const nextProject =
    projectCaseStudies[(projectIndex + 1) % projectCaseStudies.length];
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: {
      "@type": "Person",
      name: "Christ Juvalin LESSENGUI",
    },
    about: project.area,
    url: `${SITE_URL}/projets/${project.slug}`,
  }).replace(/</g, "\\u003c");

  return (
    <main className="projects-page projects-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <section className="projects-detail-hero">
        <div className="container">
          <Link className="projects-detail-back" href="/projets">
            <span aria-hidden="true">←</span> Retour aux réalisations
          </Link>
          <div className="projects-detail-heading">
            <div className="projects-detail-title">
              <span className="projects-eyebrow">{project.area}</span>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
              <div className="projects-detail-meta">
                {project.organization ? <span>{project.organization}</span> : null}
                {project.period ? <span>{project.period}</span> : null}
              </div>
            </div>
            <div className="projects-detail-art">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 48vw"
                />
              ) : (
                <span aria-hidden="true">
                  {String(projectIndex + 1).padStart(2, "0")}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-detail-content">
        <div className="container projects-detail-layout">
          <div className="projects-detail-main">
            <section className="projects-detail-block">
              <span className="projects-eyebrow">Présentation</span>
              <h2>Le contexte et la démarche.</h2>
              <p>{project.context}</p>
            </section>

            {project.objective ? (
              <section className="projects-detail-block">
                <span className="projects-eyebrow">Objectif</span>
                <h2>Ce que le travail cherchait à apporter.</h2>
                <p>{project.objective}</p>
              </section>
            ) : null}

            {project.contribution ? (
              <section className="projects-detail-block">
                <span className="projects-eyebrow">Contribution</span>
                <h2>Mon rôle dans cette réalisation.</h2>
                <p>{project.contribution}</p>
              </section>
            ) : null}

            {project.methods?.length ? (
              <ProjectList title="Méthodes mobilisées" items={project.methods} />
            ) : null}

            {project.actions?.length ? (
              <ProjectList title="Actions documentées" items={project.actions} />
            ) : null}

            {project.documentedOutputs?.length ? (
              <ProjectList
                title="Éléments documentés"
                items={project.documentedOutputs}
              />
            ) : null}

            {project.skills?.length ? (
              <section className="projects-detail-block">
                <h2>Compétences mobilisées</h2>
                <ul className="projects-detail-skills">
                  {project.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.note ? (
              <aside className="projects-detail-note">
                <span>Note de transparence</span>
                <p>{project.note}</p>
              </aside>
            ) : null}

            {project.reference ? (
              <a
                className="projects-detail-reference"
                href={project.reference.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.reference.label} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {project.externalUrl ? (
              <a
                className="projects-detail-reference"
                href={project.externalUrl}
                target="_blank"
                rel="noreferrer"
              >
                {project.externalLabel ?? "Ouvrir le lien externe"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>

          <aside className="projects-detail-aside">
            <span className="projects-eyebrow">Échange professionnel</span>
            <h2>Un besoin similaire&nbsp;?</h2>
            <p>
              Présentez votre contexte et vos objectifs pour échanger sur une
              collaboration adaptée.
            </p>
            <Link href="/projets#demande-projet">
              Discuter d’un projet <span aria-hidden="true">→</span>
            </Link>
            <Link href="/contact">Me contacter</Link>
          </aside>
        </div>

        <nav className="container projects-detail-pagination" aria-label="Autres réalisations">
          <Link href={`/projets/${previousProject.slug}`}>
            <span>Réalisation précédente</span>
            <strong>{previousProject.title}</strong>
          </Link>
          <Link href={`/projets/${nextProject.slug}`}>
            <span>Réalisation suivante</span>
            <strong>{nextProject.title}</strong>
          </Link>
        </nav>
      </section>
    </main>
  );
}
