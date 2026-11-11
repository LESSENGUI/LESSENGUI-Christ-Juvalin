"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { professionalExperiences, type ExperienceCategory } from "@/lib/content";

const filters = ["Toutes", "Technique", "Institutionnel", "Leadership"] as const;
type ExperienceFilter = (typeof filters)[number];

export function ExperienceShowcase() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>("Toutes");

  const visibleExperiences = useMemo(() => {
    if (activeFilter === "Toutes") {
      return professionalExperiences;
    }

    return professionalExperiences.filter((experience) => experience.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section experiences-section" id="about">
      <div className="container experience-showcase">
        <div className="experience-showcase-header">
          <div className="section-heading">
            <span className="eyebrow">02</span>
            <h2>Expériences professionnelles</h2>
            <p>
              Un parcours construit à travers des expériences techniques, des responsabilités institutionnelles et des engagements de leadership. Chaque expérience représente une étape de développement, d’apprentissage et de contribution à des environnements professionnels variés.
            </p>
          </div>

          <div className="experience-showcase-count" aria-live="polite">
            <span>Explorer mon parcours professionnel</span>
            <strong>{visibleExperiences.length}</strong>
            <small>expérience(s)</small>
          </div>
        </div>

        <div className="experience-filters" role="tablist" aria-label="Filtrer les expériences professionnelles">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                type="button"
                key={filter}
                className={`experience-filter${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="experience-grid">
          {visibleExperiences.map((experience) => (
            <Link
              className="experience-card"
              href={`/experiences/${experience.slug}`}
              key={experience.slug}
            >
              <div className="experience-card-visual">
                <Image
                  src={experience.coverImage}
                  alt={experience.organization}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="experience-card-overlay" aria-hidden="true" />
                {experience.logo ? (
                  <span className="experience-logo-chip">
                    <Image src={experience.logo} alt={`Logo ${experience.organization}`} width={44} height={44} />
                  </span>
                ) : (
                  <span className={`experience-logo-chip experience-logo-chip-fallback${experience.logoText && experience.logoText.length > 4 ? " experience-logo-chip-fallback-wide" : ""}`} aria-label={`Monogramme ${experience.organization}`}>
                    {experience.logoText ?? experience.organization.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <span className="experience-category-pill">{experience.category}</span>
              </div>

              <div className="experience-card-body">
                <span className="experience-card-meta">{experience.period}</span>
                <h3>{experience.title}</h3>
                <p className="experience-card-organization">{experience.organization}</p>
                <ul className="experience-card-summary">
                  <li>{experience.status}</li>
                  <li>{experience.location}</li>
                </ul>
                <span className="experience-card-link">Découvrir l’expérience <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
