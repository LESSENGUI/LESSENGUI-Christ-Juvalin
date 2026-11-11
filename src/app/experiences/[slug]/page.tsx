import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CinematicHero } from "@/components/cinematic-hero";
import { ExperienceLogo } from "@/components/experience-logo";
import { professionalExperiences } from "@/lib/content";
import { createPageMetadata } from "@/lib/site-seo";

const experienceAnchors = [
  { id: "presentation", label: "Présentation" },
  { id: "contexte", label: "Contexte" },
  { id: "missions", label: "Missions" },
  { id: "realisations", label: "Réalisations" },
  { id: "objectifs", label: "Objectifs SMART" },
  { id: "resultats", label: "Résultats" },
  { id: "competences", label: "Compétences" },
  { id: "galerie", label: "Galerie" },
  { id: "documents", label: "Documents" },
] as const;

export function generateStaticParams() {
  return professionalExperiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = professionalExperiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  return createPageMetadata({
    title: `${experience.title} — ${experience.organization}`,
    description: experience.summary,
    pathname: `/experiences/${experience.slug}`,
  });
}

function DetailInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="experience-detail-meta">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = professionalExperiences.findIndex((experience) => experience.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const experience = professionalExperiences[currentIndex];
  const previousExperience = currentIndex > 0 ? professionalExperiences[currentIndex - 1] : null;
  const nextExperience = currentIndex < professionalExperiences.length - 1 ? professionalExperiences[currentIndex + 1] : null;

  return (
    <main className="detail-shell">
      <CinematicHero
        eyebrow={`${experience.category} · Expérience professionnelle`}
        title={experience.title}
        highlight={experience.organization}
        description={experience.summary}
        backgroundImage={experience.coverImage}
        portraitImage={experience.coverImage}
        portraitAlt={`${experience.organization} — ${experience.title}`}
        links={[
          { label: "Retour aux expériences", href: "/experiences" },
          { label: "Me contacter", href: "/contact", variant: "outline" },
        ]}
        facts={[
          { value: experience.period, label: "Période" },
          { value: experience.location, label: "Localisation" },
          { value: experience.status, label: "Statut" },
        ]}
      />

      <section className="container experience-detail-content" id="about">
        <nav className="experience-detail-toc" aria-label="Sommaire de l’expérience">
          {experienceAnchors.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="experience-detail-overview">
          <article className="detail-copy experience-detail-card" id="presentation">
            <div className="experience-detail-brand">
              <ExperienceLogo logo={experience.logo} name={experience.organization} initials={experience.logoText ?? experience.organization.slice(0, 2).toUpperCase()} />
              <div>
                <span className="experience-category-pill experience-category-pill--detail">{experience.category}</span>
                <h2>{experience.organization}</h2>
              </div>
            </div>

            <p>{experience.context}</p>
          </article>

          <article className="detail-copy experience-detail-card">
            <h2>Informations sur l’expérience</h2>
            <div className="experience-detail-meta-grid">
              <DetailInfo label="Intitulé du poste" value={experience.title} />
              <DetailInfo label="Statut" value={experience.status} />
              <DetailInfo label="Période" value={experience.period} />
              <DetailInfo label="Localisation" value={experience.location} />
              <DetailInfo label="Département" value={experience.department} />
              <DetailInfo label="Service" value={experience.service} />
            </div>
          </article>
        </div>

        <section className="experience-detail-section detail-copy" id="contexte">
          <h2>Contexte professionnel</h2>
          <p>{experience.context}</p>
        </section>

        <section className="experience-detail-section detail-copy" id="missions">
          <h2>Missions et responsabilités</h2>
          <ul className="experience-detail-list">
            {experience.missions.map((mission) => (
              <li key={mission}>{mission}</li>
            ))}
          </ul>
        </section>

        <section className="experience-detail-section detail-copy" id="realisations">
          <h2>Réalisations et contributions — méthode CAR</h2>
          <div className="experience-result-grid">
            {experience.achievements.map((achievement, index) => (
              <article className="experience-result-card" key={`${achievement.context}-${index}`}>
                <span className="experience-result-index">CAR {String(index + 1).padStart(2, "0")}</span>
                <h3>Contexte</h3>
                <p>{achievement.context}</p>
                <h3>Action</h3>
                <p>{achievement.action}</p>
                <h3>Résultat</h3>
                <p>{achievement.result}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-detail-section detail-copy" id="objectifs">
          <h2>Objectifs et indicateurs — méthode SMART</h2>
          <div className="experience-result-grid">
            {experience.smartObjectives.map((objective, index) => (
              <article className="experience-smart-card" key={`${objective.title}-${index}`}>
                <span className="experience-result-index">SMART {String(index + 1).padStart(2, "0")}</span>
                <h3>{objective.title}</h3>
                <p>{objective.objective}</p>
                <strong>Indicateur</strong>
                <p>{objective.indicator}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-detail-section detail-copy" id="resultats">
          <h2>Résultats et impact</h2>
          <ul className="experience-detail-list">
            {experience.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>

        <section className="experience-detail-section detail-copy" id="competences">
          <h2>Compétences mobilisées</h2>
          <div className="experience-skill-grid">
            {experience.skills.map((group) => (
              <div className="experience-skill-group" key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="experience-detail-section detail-copy" id="galerie">
          <h2>Galerie professionnelle</h2>
          <div className="experience-gallery-grid">
            {experience.gallery.map((item) => (
              <figure className="experience-gallery-item" key={item.src}>
                <div className="experience-gallery-image-wrap">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="experience-detail-section detail-copy" id="documents">
          <h2>Documents et références</h2>
          {experience.documents && experience.documents.length > 0 ? (
            <ul className="experience-detail-list">
              {experience.documents.map((document) => (
                <li key={document.label}>
                  {document.href ? (
                    <Link href={document.href}>{document.label}</Link>
                  ) : (
                    <span>{document.label}</span>
                  )}
                  <small>{document.note}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucun document officiel n’a été publié pour cette expérience. Les éléments disponibles sont signalés selon les autorisations et le contexte de publication.</p>
          )}
        </section>

        <div className="experience-pagination">
          {previousExperience ? (
            <Link className="experience-pagination-link" href={`/experiences/${previousExperience.slug}`}>
              ← Expérience précédente
            </Link>
          ) : (
            <span className="experience-pagination-link is-disabled">← Expérience précédente</span>
          )}

          <Link className="experience-pagination-link secondary" href="/experiences">
            Retour aux expériences
          </Link>

          {nextExperience ? (
            <Link className="experience-pagination-link" href={`/experiences/${nextExperience.slug}`}>
              Expérience suivante →
            </Link>
          ) : (
            <span className="experience-pagination-link is-disabled">Expérience suivante →</span>
          )}
        </div>
      </section>
    </main>
  );
}
