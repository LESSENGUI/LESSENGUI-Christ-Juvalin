import { notFound } from "next/navigation";
import { CinematicHero } from "@/components/cinematic-hero";
import { skillDetails } from "@/lib/content";
import { createPageMetadata } from "@/lib/site-seo";

const skillHeroLines: Record<string, string> = {
  "maintenance-industrielle-mecanique": "La technique au service de la performance.",
  "gestion-projets-administration": "Structurer les idées. Piloter avec rigueur.",
  "leadership-gouvernance": "Mobiliser les talents. Faire avancer l’action.",
  "numerique-stem-bureautique": "Les outils du futur, maîtrisés au service des projets.",
  "sciences-communication-langues": "Comprendre, expliquer, transférer le savoir.",
};

const skillHeroImages: Record<string, string> = {
  "maintenance-industrielle-mecanique": "/img/BRALICO EN FRANCAIS.jpeg",
  "gestion-projets-administration": "/img/Lessengui%20img2.jpg",
  "leadership-gouvernance": "/img/christ1.jpg",
  "numerique-stem-bureautique": "/img/christ2.jpg",
  "sciences-communication-langues": "/img/Lessengui%20img1.jpg",
};

export function generateStaticParams() {
  return skillDetails.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = skillDetails.find((entry) => entry.slug === slug);

  if (!skill) {
    notFound();
  }

  return createPageMetadata({
    title: skill.title,
    description: skill.summary,
    pathname: `/savoir-faire/${skill.slug}`,
  });
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = skillDetails.find((entry) => entry.slug === slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="detail-shell">
      <CinematicHero
        eyebrow={`Domaine · ${skill.title}`}
        title={skill.title}
        highlight={skillHeroLines[skill.slug]}
        description={skill.summary}
        portraitImage={skillHeroImages[skill.slug] ?? "/img/Lessengui%20img2.jpg"}
        portraitAlt={`Illustration du domaine ${skill.title}`}
        links={[
          { label: "Tous les domaines", href: "/#skills" },
          { label: "Parlons de votre projet", href: "/#contact", variant: "outline" },
        ]}
      />

      <section className="container service-detail-content" id="about">
        <div className="service-detail-layout">
          <div className="detail-copy service-detail-overview">
            <span className="story-section-kicker">Comprendre le besoin · structurer l’action · viser l’impact</span>
            <h2>Présentation</h2>
            <p>{skill.overview}</p>
          </div>

          <aside className="detail-side service-detail-aside">
            <h3>Repères</h3>
            <div className="detail-metrics">
              {skill.metrics.map((metric, index) => (
                <div className="metric-card service-detail-metric" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <section className="service-detail-focus" aria-labelledby="skill-focus-title">
          <div className="story-section-heading">
            <span className="story-section-kicker">Domaine d’expertise</span>
            <h2 id="skill-focus-title">Axes de travail</h2>
            <p>Les interventions sont pensées pour apporter des réponses utiles, structurées et directement applicables.</p>
          </div>
          <div className="service-detail-focus-grid">
            {skill.focus.map((item, index) => (
              <article className="service-focus-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="service-detail-outcomes" aria-labelledby="skill-outcomes-title">
          <div className="service-outcomes-heading">
            <span className="story-section-kicker">Finalité</span>
            <h2 id="skill-outcomes-title">Résultats attendus</h2>
          </div>
          <ul>
            {skill.outcomes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="service-detail-focus" aria-labelledby="skill-skills-title">
          <div className="story-section-heading">
            <span className="story-section-kicker">Compétences clés</span>
            <h2 id="skill-skills-title">Ce que ce domaine mobilise</h2>
            <p>Chaque domaine s’appuie sur des savoir-faire précis, testés dans la pratique et adaptés à des missions concrètes.</p>
          </div>
          <div className="service-detail-focus-grid">
            {skill.skills.map((item, index) => (
              <article className="service-focus-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <nav className="service-related-list" aria-label="Autres domaines">
          <div><span className="story-section-kicker">Explorer aussi</span><h2>Autres savoir-faire</h2></div>
          <div className="service-related-links">
            {skillDetails.filter((item) => item.slug !== skill.slug).slice(0, 4).map((item) => (
              <a href={`/savoir-faire/${item.slug}`} key={item.slug}>{item.title}<span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </nav>
      </section>
    </main>
  );
}
