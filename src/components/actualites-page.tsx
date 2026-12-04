"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { publications, storyDetails } from "@/lib/content";
import { projectCaseStudies } from "@/lib/project-cases";

const categories = [
  "Toutes",
  "Actualités et événements",
  "Articles",
  "Revues",
  "Ouvrages",
  "Publications",
  "Pensées et réflexions",
] as const;

type Category = (typeof categories)[number];
type NewsItem = {
  key: string;
  title: string;
  category: Category;
  date: string;
  description: string;
  href: string;
  external?: boolean;
  image?: string;
};

export function ActualitesPage({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<Category>("Toutes");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("Toutes les dates");

  const items: NewsItem[] = useMemo(() => {
    const publicationItems: NewsItem[] = publications.map((publication) => ({
      key: publication.title,
      title: publication.title,
      category: publication.status.startsWith("Publié") ? "Ouvrages" : "Publications",
      date: "",
      description:
        publication.status.startsWith("Publié")
          ? `Ouvrage publié dans le domaine ${publication.domain.toLocaleLowerCase("fr")}.`
          : `Production intellectuelle en cours dans le domaine ${publication.domain.toLocaleLowerCase("fr")}.`,
      href: publication.href ?? "/projets",
      external: Boolean(publication.href),
      image:
        publication.image ??
        publication.editions.find((edition) => edition.language === "Français")?.image,
    }));

    const eventItems: NewsItem[] = projectCaseStudies
      .filter((project) => project.period)
      .map((project) => ({
        key: project.slug,
        title: project.title,
        category: "Actualités et événements",
        date: project.period ?? "",
        description: project.summary,
        href: `/projets/${project.slug}`,
        image: project.image,
      }));

    const articleItems: NewsItem[] = [
      {
        key: "plan-publication-12-semaines",
        title: "Plan de publication 12 semaines",
        category: "Articles",
        date: "",
        description:
          "Plan hebdomadaire de publications SEO et réseaux sociaux sur les thèmes de maintenance industrielle, leadership, STEM, innovation et développement.",
        href: "/posts/fr",
      },
    ];

    const thoughtItems: NewsItem[] = storyDetails.map((story) => ({
      key: story.slug,
      title: story.title,
      category: "Pensées et réflexions",
      date: "",
      description: story.intro,
      href: `/stories/${story.slug}`,
    }));

    return [
      ...eventItems,
      ...publicationItems,
      ...articleItems,
      ...thoughtItems,
    ];
  }, []);

  const years = useMemo(() => {
    const found = items
      .map((item) => item.date.match(/\b(?:19|20)\d{2}\b/g)?.[0])
      .filter((value): value is string => Boolean(value));
    return ["Toutes les dates", ...Array.from(new Set(found)).sort().reverse()];
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr");

    return items.filter((item) => {
      const matchesCategory = category === "Toutes" || item.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${item.title} ${item.description} ${item.category}`
          .toLocaleLowerCase("fr")
          .includes(normalizedQuery);
      const matchesYear = year === "Toutes les dates" || item.date.includes(year);
      return matchesCategory && matchesQuery && matchesYear;
    });
  }, [category, items, query, year]);

  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <>
      {!limit ? (
        <div className="actualites-toolbar">
          <div className="actualites-filters" aria-label="Filtrer les actualités">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "is-active" : undefined}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="actualites-controls">
            <label>
              <span>Recherche</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Titre ou mot-clé"
              />
            </label>
            <label>
              <span>Chronologie</span>
              <select value={year} onChange={(event) => setYear(event.target.value)}>
                {years.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <button
              type="button"
              className="actualites-reset"
              onClick={() => {
                setCategory("Toutes");
                setQuery("");
                setYear("Toutes les dates");
              }}
            >
              Réinitialiser
            </button>
          </div>
        </div>
      ) : null}

      {visibleItems.length ? (
        <div className="actualites-grid" aria-live="polite">
          {visibleItems.map((item) => {
            const content = (
              <>
                {item.image ? (
                  <div className="actualites-card-cover">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 31vw"
                    />
                  </div>
                ) : (
                  <div className="actualites-card-mark" aria-hidden="true">CJ</div>
                )}
                <div className="actualites-card-copy">
                  <div className="actualites-card-meta">
                    <span>{item.category}</span>
                    {item.date ? <time>{item.date}</time> : null}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="actualites-card-link">
                    Consulter <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </>
            );

            return item.external ? (
              <a
                className="actualites-card"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                key={item.key}
              >
                {content}
              </a>
            ) : (
              <Link className="actualites-card" href={item.href} key={item.key}>
                {content}
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="actualites-empty">
          <h3>Aucun résultat</h3>
          <p>Aucune actualité ne correspond à ces filtres.</p>
        </div>
      )}

      {!limit && visibleItems.length ? (
        <p className="actualites-results">{visibleItems.length} résultat{visibleItems.length > 1 ? "s" : ""}</p>
      ) : null}
    </>
  );
}
