"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type JourneyItem = {
  date: string;
  title: string;
  place: string;
};

export function AcademicJourney({ items }: { items: JourneyItem[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        ".academic-journey__rule",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "bottom 72%",
            scrub: 0.7,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".academic-journey__entry").forEach((entry) => {
        gsap.fromTo(
          entry,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: entry,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <article className="academic-journey" ref={rootRef} aria-label="Parcours académique">
      <div className="academic-journey__rule" aria-hidden="true" />
      <div className="academic-journey__binding" aria-hidden="true">
        {items.map((item, index) => <i key={`${item.date}-${index}`} />)}
      </div>

      {items.map((item, index) => (
        <section className="academic-journey__entry" key={`${item.date}-${item.title}`}>
          <span className="academic-journey__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="academic-journey__content">
            <time className="academic-journey__date">{item.date}</time>
            <h3>{item.title}</h3>
            <p>{item.place}</p>
          </div>
        </section>
      ))}
    </article>
  );
}
