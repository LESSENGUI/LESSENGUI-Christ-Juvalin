"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { ContactForm } from "@/components/contact-form";
import {
  projects as portfolioItems,
  publications,
  resumeDocuments,
  services as serviceLinks,
  serviceDetails,
  trainingCertificates,
  trainings,
} from "@/lib/content";
import { projectCaseStudies } from "@/lib/project-cases";
import { socialLinks } from "@/lib/social-links";

const projectAreas = [
  "Tous les domaines",
  "Maintenance industrielle",
  "Solutions numériques",
  "Leadership & développement",
] as const;

const certificateAreas = [
  "Toutes",
  "Leadership & gouvernance",
  "Gestion de projets",
  "Sciences & technologies",
  "Développement & coopération",
  "Formation & compétences professionnelles",
  "Engagement citoyen",
] as const;

type CertificateArea = (typeof certificateAreas)[number];

const services = [
  {
    number: "01",
    title: "Maintenance industrielle et expertise technique",
    description:
      "Appui à l’analyse des pannes, à la documentation technique et à l’organisation de la maintenance.",
    items: [
      "Diagnostic et analyse des défaillances",
      "Études de fonctionnement des équipements",
      "Documentation et organisation de la maintenance",
      "Appui à l’optimisation des opérations de maintenance",
    ],
  },
  {
    number: "02",
    title: "Solutions numériques",
    description:
      "Accompagnement de sites internet, de plateformes et d’outils numériques adaptés aux besoins d’une organisation.",
    items: [
      "Conception de sites institutionnels et associatifs",
      "Réalisation de plateformes numériques",
      "Valorisation de la présence digitale",
      "Accompagnement de projets numériques",
    ],
  },
  {
    number: "03",
    title: "Gestion de projets et développement",
    description:
      "Appui à la structuration, à la coordination et au suivi des initiatives de développement.",
    items: [
      "Planification des activités",
      "Documents de projets",
      "Suivi-évaluation et coordination",
    ],
  },
  {
    number: "04",
    title: "Rédaction professionnelle et documentation",
    description:
      "Organisation et mise en forme de contenus techniques, institutionnels et professionnels.",
    items: [
      "Rapports et documents techniques",
      "Documents institutionnels",
      "Structuration de dossiers professionnels",
    ],
  },
] as const;

function getCertificateArea(category: string, title: string): CertificateArea {
  const normalizedTitle = title.toLocaleLowerCase("fr");

  if (
    normalizedTitle.includes("climatique") ||
    normalizedTitle.includes("partenariats public-privé")
  ) {
    return "Développement & coopération";
  }

  if (
    normalizedTitle.includes("élections") ||
    normalizedTitle.includes("responsabilité citoyenne") ||
    normalizedTitle.includes("organisation communautaire")
  ) {
    return "Engagement citoyen";
  }

  if (category === "gestion-projets-developpement-durable") {
    return "Gestion de projets";
  }

  if (category === "leadership-gouvernance-citoyennete") {
    return "Leadership & gouvernance";
  }

  if (
    category === "informatique-developpement-web" ||
    category === "sciences-innovation"
  ) {
    return "Sciences & technologies";
  }

  return "Formation & compétences professionnelles";
}

const certificationItems = [
  ...trainingCertificates.map((certificate) => {
    const training = trainings.find(
      (item) => item.slug === certificate.trainingSlug,
    );

    if (!training) {
      throw new Error(
        `Formation introuvable pour le certificat ${certificate.id}`,
      );
    }

    return {
      key: certificate.id,
      title: certificate.title,
      organization: certificate.organization,
      description: training.description,
      date: certificate.date,
      status: training.status,
      area: getCertificateArea(training.category, training.title),
      documentHref: certificate.url,
      detailHref: `/formations/${certificate.trainingSlug}`,
    };
  }),
  ...portfolioItems
    .filter((item) => item.category === "Distinctions & attestations")
    .map((item) => {
      if (!item.image) {
        throw new Error(`Document manquant pour « ${item.title} »`);
      }

      const area: CertificateArea = item.title.includes("BRALICO")
        ? "Formation & compétences professionnelles"
        : item.title.includes("AUSP")
          ? "Engagement citoyen"
          : "Sciences & technologies";

      return {
        key: item.title,
        title: item.title,
        organization: "Document de parcours",
        description: item.description,
        date: "",
        status: "Attestation ou distinction",
        area,
        documentHref: item.image,
        detailHref: undefined,
      };
    }),
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projectCaseStudies)[number];
  index: number;
}) {
  return (
    <Link
      className="projects-case-card"
      href={`/projets/${project.slug}`}
      data-project-reveal
    >
      <div className={`projects-case-visual${project.image ? "" : " is-abstract"}`}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
        ) : (
          <span className="projects-case-visual-mark" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className="projects-case-area">{project.area}</span>
      </div>
      <div className="projects-case-copy">
        <div className="projects-case-meta">
          <span>{project.organization ?? "Initiative documentée"}</span>
          {project.period ? <span>{project.period}</span> : null}
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className="projects-case-link">
          Découvrir la réalisation <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

function CertificateCard({
  item,
}: {
  item: (typeof certificationItems)[number];
}) {
  return (
    <article className="projects-certificate-card" data-project-reveal>
      <div className="projects-certificate-icon" aria-hidden="true">
        <span>DOC</span>
        <b>↗</b>
      </div>
      <div className="projects-certificate-copy">
        <span className="projects-certificate-area">{item.area}</span>
        <h3>{item.title}</h3>
        <p>{item.organization}</p>
        <p className="projects-certificate-description">{item.description}</p>
        <div className="projects-certificate-meta">
          {item.date ? <span>{item.date}</span> : null}
          <span>{item.status}</span>
        </div>
        <div className="projects-certificate-actions">
          <a href={item.documentHref} target="_blank" rel="noreferrer">
            Consulter le document <span aria-hidden="true">↗</span>
          </a>
          {item.detailHref ? (
            <Link href={item.detailHref}>Voir la formation</Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const [activeProjectArea, setActiveProjectArea] =
    useState<(typeof projectAreas)[number]>("Tous les domaines");
  const [activeCertificateArea, setActiveCertificateArea] =
    useState<CertificateArea>("Toutes");

  const visibleProjects = useMemo(
    () =>
      activeProjectArea === "Tous les domaines"
        ? projectCaseStudies
        : projectCaseStudies.filter(
            (project) => project.area === activeProjectArea,
          ),
    [activeProjectArea],
  );

  const visibleCertificates = useMemo(
    () =>
      activeCertificateArea === "Toutes"
        ? certificationItems
        : certificationItems.filter(
            (item) => item.area === activeCertificateArea,
          ),
    [activeCertificateArea],
  );

  const linkedIn = socialLinks.find((link) => link.name === "LinkedIn");
  const whatsApp = socialLinks.find((link) => link.name === "WhatsApp");

  return (
    <div className="projects-page">
      <section className="section projects-work-section" id="about">
        <div className="container">
          <div id="realisations" />
          <div className="projects-section-heading" data-project-reveal>
            <div>
              <span className="projects-eyebrow">01 · Réalisations</span>
              <h2>Quelques réalisations qui illustrent mon approche.</h2>
            </div>
            <p>
              Des études techniques, des projets numériques et des initiatives
              documentées. Chaque fiche distingue les éléments disponibles des
              informations qui ne sont pas publiées.
            </p>
          </div>

          <div className="projects-domain-filters" aria-label="Filtrer les réalisations">
            {projectAreas.map((area) => (
              <button
                type="button"
                key={area}
                aria-pressed={activeProjectArea === area}
                className={
                  activeProjectArea === area ? "is-active" : undefined
                }
                onClick={() => setActiveProjectArea(area)}
              >
                {area}
              </button>
            ))}
          </div>

          <div className="projects-case-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={projectCaseStudies.indexOf(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-services-section" id="interventions">
        <div className="container">
          <div className="projects-section-heading" data-project-reveal>
            <div>
              <span className="projects-eyebrow">02 · Collaboration</span>
              <h2>Comment puis-je contribuer à vos projets&nbsp;?</h2>
            </div>
            <p>
              Un premier échange permet de préciser le besoin, le contexte et
              les prochaines étapes. Les propositions et devis sont établis
              selon chaque demande.
            </p>
          </div>

          <div className="projects-service-grid">
            {services.map((service) => (
              <article
                className="projects-service-card"
                key={service.number}
                data-project-reveal
              >
                <div className="projects-service-top">
                  <span>{service.number}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href="#demande-projet">
                  Demander un échange <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-section service-page-section" id="domaines-services">
        <div className="container service-page-container">
          <div className="section-heading">
            <span className="eyebrow">Domaines d’intervention</span>
            <h2>Un appui adapté à vos objectifs</h2>
            <p>Des compétences en industrie, numérique, gestion et formation, mobilisées en fonction des besoins de votre organisation ou de votre projet.</p>
          </div>
          <div className="service-grid">
            {serviceLinks.map((service, index) => {
              const slug = service.href.split("/").pop();
              const detail = serviceDetails.find((item) => item.slug === slug);
              return (
                <a className="service-card service-page-card" href="#demande-projet" key={service.title}>
                  <div className="service-page-card-top">
                    <span className="service-icon" aria-hidden="true">{service.icon}</span>
                    <span className="service-page-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="service-arrow" aria-hidden="true">↗</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{detail?.summary ?? service.description}</p>
                  {detail ? (
                    <ul className="service-page-focus">
                      {detail.focus.slice(0, 2).map((focus) => <li key={focus}>{focus}</li>)}
                    </ul>
                  ) : null}
                  <span className="text-link">Explorer les axes de travail <b aria-hidden="true">→</b></span>
                </a>
              );
            })}
          </div>
          <div className="service-page-contact">
            <div>
              <span className="eyebrow">Un besoin spécifique ?</span>
              <h3>Parlons de votre projet</h3>
              <p>Présentez votre contexte, vos objectifs et les compétences dont vous avez besoin.</p>
            </div>
            <a className="button button-primary" href="#demande-projet">Échanger sur votre besoin <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section projects-publications-section" id="publications">
        <div className="container">
          <div className="projects-section-heading" data-project-reveal>
            <div>
              <span className="projects-eyebrow">03 · Publications & recherche</span>
              <h2>Une bibliothèque de travaux et d’ouvrages.</h2>
            </div>
            <p>
              Les ouvrages publiés sont séparés des manuscrits en cours. Les
              informations bibliographiques sont affichées lorsqu’elles sont
              disponibles.
            </p>
          </div>

          <div className="projects-publication-grid">
            {publications.map((publication) => {
              const cover =
                publication.image ??
                publication.editions.find(
                  (edition) => edition.language === "Français",
                )?.image ??
                publication.editions[0]?.image;
              const description = publication.title.includes("K-123-626")
                ? "Étude technique consacrée à l’analyse et à l’optimisation du fonctionnement de la soutireuse K-123-626."
                : publication.title.includes("Leibniz")
                  ? "Ouvrage de mathématiques portant sur l’application de la formule de Leibniz aux intégrales généralisées."
                  : publication.title === "Apprendre le Yipunu"
                    ? "Ouvrage consacré à l’apprentissage du yipunu."
                    : publication.title === "Histoire de ma vie"
                      ? "Manuscrit autobiographique en cours d’élaboration."
                      : "Travail de recherche en cours autour du deuxième principe de la thermodynamique.";

              return (
                <article
                  className="projects-publication-card"
                  key={publication.title}
                  data-project-reveal
                >
                  <div
                    className={`projects-publication-cover${cover ? "" : " is-placeholder"}`}
                  >
                    {cover ? (
                      <Image
                        src={cover}
                        alt={`Couverture de « ${publication.title} »`}
                        fill
                        sizes="(max-width: 700px) 88vw, (max-width: 1050px) 42vw, 24vw"
                      />
                    ) : (
                      <span>
                        <small>Couverture non fournie</small>
                        <strong>{publication.title}</strong>
                      </span>
                    )}
                    <span className="projects-publication-status">
                      {publication.status}
                    </span>
                  </div>
                  <div className="projects-publication-copy">
                    <span className="projects-publication-domain">
                      {publication.domain}
                    </span>
                    <h3>{publication.title}</h3>
                    <p>{description}</p>
                    <dl>
                      <div>
                        <dt>Auteur</dt>
                        <dd>Christ Juvalin LESSENGUI</dd>
                      </div>
                      {publication.publisher !== "En cours" ? (
                        <div>
                          <dt>Éditeur</dt>
                          <dd>{publication.publisher}</dd>
                        </div>
                      ) : null}
                      {publication.isbn ? (
                        <div>
                          <dt>ISBN</dt>
                          <dd>{publication.isbn}</dd>
                        </div>
                      ) : null}
                    </dl>
                    {publication.href ? (
                      <a
                        className="projects-text-link"
                        href={publication.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Consulter l’ouvrage <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="projects-publication-note">
                        Manuscrit en cours — aucun lien public disponible.
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section projects-certificates-section" id="certifications">
        <div className="container">
          <div className="projects-section-heading" data-project-reveal>
            <div>
              <span className="projects-eyebrow">04 · Parcours & distinctions</span>
              <h2>Certifications et documents de parcours.</h2>
            </div>
            <p>
              Une sélection filtrable d’attestations, de certifications et de
              reconnaissances. Les documents s’ouvrent dans le lecteur du
              navigateur.
            </p>
          </div>

          <div
            className="projects-certificate-filters"
            aria-label="Filtrer les certificats et distinctions"
          >
            {certificateAreas.map((area) => (
              <button
                type="button"
                key={area}
                aria-pressed={activeCertificateArea === area}
                className={
                  activeCertificateArea === area ? "is-active" : undefined
                }
                onClick={() => setActiveCertificateArea(area)}
              >
                {area}
              </button>
            ))}
          </div>

          <div className="projects-certificate-grid" aria-live="polite">
            {visibleCertificates.map((item) => (
              <CertificateCard key={item.key} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-contact-section" id="demande-projet">
        <div className="container">
          <div className="projects-contact-intro" data-project-reveal>
            <span className="projects-eyebrow">05 · Prenons contact</span>
            <h2>
              Une idée à concrétiser&nbsp;? Construisons ensemble la prochaine
              réalisation.
            </h2>
            <p>
              Je suis ouvert aux collaborations professionnelles, aux missions
              techniques, aux projets numériques, aux initiatives de
              développement et aux partenariats institutionnels. Présentez-moi
              votre besoin et échangeons sur les possibilités de collaboration.
            </p>
            <div className="projects-contact-links">
              <a href="/contact">Me contacter</a>
              {whatsApp ? (
                <a href={whatsApp.href} target="_blank" rel="noreferrer">
                  Discuter sur WhatsApp
                </a>
              ) : null}
              {linkedIn ? (
                <a href={linkedIn.href} target="_blank" rel="noreferrer">
                  Voir mon profil LinkedIn
                </a>
              ) : null}
              {resumeDocuments.map((document) => (
                <a
                  href={`/documents_pdf/${encodeURIComponent(document.filename)}`}
                  key={document.filename}
                  target="_blank"
                  rel="noreferrer"
                >
                  Télécharger {document.title}
                </a>
              ))}
            </div>
          </div>
          <div className="projects-contact-form" data-project-reveal>
            <div>
              <span className="projects-eyebrow">Demande de collaboration</span>
              <h3>Parlons de votre besoin.</h3>
              <p>
                Décrivez votre demande ; le budget reste facultatif et peut
                être précisé si vous le souhaitez.
              </p>
            </div>
            <ContactForm mode="project" />
          </div>
        </div>
      </section>
    </div>
  );
}
