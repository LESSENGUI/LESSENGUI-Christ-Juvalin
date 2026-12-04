"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Experience = {
  date: string;
  title: string;
  place: string;
  logo?: string;
  logoText: string;
  details: string[];
};

export function ExperienceMagazine({
  experiences,
  className = "",
}: {
  experiences: Experience[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const activeExperience = experiences[activeIndex];

  function selectExperience(index: number) {
    setActiveIndex((index + experiences.length) % experiences.length);
  }

  useEffect(() => {
    if (!rootRef.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(".experience-magazine__heading > *", {
        y: 24,
        autoAlpha: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 82%", once: true },
      });

      gsap.fromTo(
        ".experience-magazine__line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ".experience-magazine__timeline",
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.7,
          },
        },
      );

      gsap.from(".experience-magazine__period", {
        scale: 0.72,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".experience-magazine__timeline", start: "top 78%", once: true },
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.fromTo(
      cardRef.current,
      { autoAlpha: 0, y: 18, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.62, ease: "power3.out" },
    );
  }, [activeIndex]);

  useEffect(() => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll<HTMLElement>("[data-experience-period]");
    const observer = new IntersectionObserver((entries) => {
      if (window.innerWidth > 700) return;
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const index = Number((visible.target as HTMLElement).dataset.experienceIndex);
        setActiveIndex(index);
      }
    }, { threshold: [0.45, 0.7] });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [experiences.length]);

  return (
    <div className={`experience-magazine${className ? ` ${className}` : ""}`} ref={rootRef}>
      <header className="experience-magazine__heading">
        <div>
          <span className="experience-magazine__eyebrow">Mon parcours</span>
          <h2>Expériences</h2>
        </div>
        <div className="experience-magazine__counter" aria-label={`Expérience ${activeIndex + 1} sur ${experiences.length}`}>
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
          <span>/ {String(experiences.length).padStart(2, "0")}</span>
        </div>
      </header>

      <div className="experience-magazine__layout">
        <aside className="experience-magazine__timeline" aria-label="Chronologie des expériences">
          <div className="experience-magazine__line" aria-hidden="true" />
          {experiences.map((experience, index) => (
            <button
              type="button"
              className={`experience-magazine__period${index === activeIndex ? " is-active" : ""}`}
              key={`${experience.date}-${experience.title}-${index}`}
              onClick={() => selectExperience(index)}
              aria-pressed={index === activeIndex}
            >
              <span className="experience-magazine__node" aria-hidden="true">
                <i />
              </span>
              <span className="experience-magazine__period-copy">
                <b>{String(index + 1).padStart(2, "0")}</b>
                <time>{experience.date}</time>
              </span>
            </button>
          ))}
        </aside>

        <article
          className="experience-magazine__card"
          ref={cardRef}
          data-experience-period
          data-experience-index={activeIndex}
        >
          <div className="experience-magazine__card-top">
            <span className="experience-magazine__date-badge">{activeExperience.date}</span>
            {activeExperience.logo ? (
              <span className="experience-magazine__logo">
                <Image
                  src={activeExperience.logo}
                  alt={`Logo de ${activeExperience.place}`}
                  width={180}
                  height={88}
                />
              </span>
            ) : (
              <span className="experience-magazine__monogram" aria-label={activeExperience.place}>
                {activeExperience.logoText}
              </span>
            )}
          </div>

          <div className="experience-magazine__card-body">
            <p className="experience-magazine__kicker">Expérience professionnelle</p>
            <h3>{activeExperience.title}</h3>
            <p className="experience-magazine__organization">{activeExperience.place}</p>

            <ul className={`experience-magazine__responsibilities experience-magazine__responsibilities--${activeExperience.details.length}`}>
              {activeExperience.details.map((detail, index) => (
                <li key={detail}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="experience-magazine__controls">
            <button type="button" onClick={() => selectExperience(activeIndex - 1)} aria-label="Expérience précédente">
              <span aria-hidden="true">←</span>
              <small>Précédent</small>
            </button>
            <span className="experience-magazine__progress" aria-hidden="true">
              {experiences.map((experience, index) => (
                <i className={index === activeIndex ? "is-active" : ""} key={`${experience.date}-${experience.title}-${index}`} />
              ))}
            </span>
            <button type="button" onClick={() => selectExperience(activeIndex + 1)} aria-label="Expérience suivante">
              <small>Suivant</small>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
