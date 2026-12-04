"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionExperience() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    if (reducedMotion.matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | undefined;
    let tickerCallback: ((time: number) => void) | undefined;
    if (!coarsePointer.matches) {
      lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);
      tickerCallback = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cinematic-backdrop").forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -2, scale: 1.035 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".cinematic-hero"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".home-hero__scene-layer").forEach((scene) => {
        gsap.to(scene, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".home-hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".home-about__visual").forEach((visual) => {
        gsap.fromTo(
          visual,
          { y: 18 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: visual.closest(".home-about"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".cinematic-copy").forEach((copy) => {
        gsap.from(copy.children, {
          autoAlpha: 0,
          y: 22,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-card, .portfolio-item").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    });

    const interactiveSelector = ".button, .text-link, .header-cta, .brand";
    const interactiveElements = Array.from(
      document.querySelectorAll<HTMLElement>(interactiveSelector),
    );

    const handlePointerMove = (event: PointerEvent) => {
      if (coarsePointer.matches) return;
      const element = event.currentTarget as HTMLElement;
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      element.style.setProperty("--magnetic-x", `${x * 0.1}px`);
      element.style.setProperty("--magnetic-y", `${y * 0.1}px`);
    };

    const handlePointerLeave = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      element.style.removeProperty("--magnetic-x");
      element.style.removeProperty("--magnetic-y");
    };

    interactiveElements.forEach((element) => {
      element.addEventListener("pointermove", handlePointerMove);
      element.addEventListener("pointerleave", handlePointerLeave);
    });

    return () => {
      context.revert();
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        if (tickerCallback) {
          gsap.ticker.remove(tickerCallback);
        }
        lenis.destroy();
      }
      interactiveElements.forEach((element) => {
        element.removeEventListener("pointermove", handlePointerMove);
        element.removeEventListener("pointerleave", handlePointerLeave);
        element.style.removeProperty("--magnetic-x");
        element.style.removeProperty("--magnetic-y");
      });
      ScrollTrigger.refresh();
    };
  }, []);

  return null;
}
