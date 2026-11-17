"use client";

import { useEffect } from "react";

const revealSelector = [
  "main .section-heading",
  "main .subsection-heading",
  "main .story-section-heading",
  "main .timeline-card",
  "main .scroll-timeline-card",
  "main .experience-card",
  "main .experience-detail-card",
  "main .experience-detail-section",
  "main .experience-result-card",
  "main .experience-smart-card",
  "main .training-card",
  "main .training-library-card",
  "main .training-detail-section",
  "main .training-organization-panel",
  "main .competency-card",
  "main .service-card",
  "main .service-focus-card",
  "main .metric-card",
  "main .project-card",
  "main .projects-detail-block",
  "main .projects-detail-aside",
  "main [data-project-reveal]",
  "main .profile-modal-card",
  "main .story-commitment-card",
  "main .activity-highlight-card",
  "main .ecology-commitment-card",
  "main .impact-highlight-card",
  "main .story-narrative",
  "main .story-feature-section",
  "main .story-related-links",
  "main .resume-document-card",
  "main .journey-history-group",
  "main .journey-training-heading",
  "main .story-link-list > a",
  "main .roles-panel",
  "main .stories-panel",
  "main .document-panel",
].join(",");

export function MotionSystem() {
  useEffect(() => {
    const body = document.body;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let intersectionObserver: IntersectionObserver | undefined;

    function showAllContent() {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        element.classList.add("motion-visible");
        element.classList.remove("motion-reveal");
      });
    }

    function revealElement(element: HTMLElement) {
      if (
        element.classList.contains("motion-visible") ||
        element.classList.contains("motion-reveal")
      ) {
        return;
      }

      if (!intersectionObserver) {
        element.classList.add("motion-visible");
        return;
      }

      element.classList.add("motion-reveal");
      const siblings = Array.from(element.parentElement?.children ?? []).filter(
        (sibling) => sibling.matches(revealSelector),
      );
      const index = Math.max(0, siblings.indexOf(element));
      element.style.setProperty(
        "--motion-delay",
        `${Math.min(index, 4) * 55}ms`,
      );
      intersectionObserver.observe(element);
    }

    function observeContent(root: ParentNode) {
      if ("IntersectionObserver" in window) {
        intersectionObserver ??= new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("motion-visible");
                intersectionObserver?.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
        );
      }

      if (root instanceof HTMLElement && root.matches(revealSelector)) {
        revealElement(root);
      }

      root.querySelectorAll<HTMLElement>(revealSelector).forEach(revealElement);
    }

    function syncMotionPreference() {
      if (motionPreference.matches) {
        body.classList.remove("motion-enabled");
        intersectionObserver?.disconnect();
        showAllContent();
        return;
      }

      body.classList.add("motion-enabled");
      observeContent(document);
    }

    const mutationObserver = new MutationObserver((records) => {
      if (!motionPreference.matches) {
        records.forEach((record) => {
          record.addedNodes.forEach((node) => {
            if (node instanceof HTMLElement) {
              observeContent(node);
            }
          });
        });
      }
    });

    syncMotionPreference();
    mutationObserver.observe(body, { childList: true, subtree: true });
    motionPreference.addEventListener("change", syncMotionPreference);

    return () => {
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
      motionPreference.removeEventListener("change", syncMotionPreference);
      body.classList.remove("motion-enabled");
      document.querySelectorAll<HTMLElement>(".motion-reveal, .motion-visible").forEach((element) => {
        element.classList.remove("motion-reveal", "motion-visible");
        element.style.removeProperty("--motion-delay");
      });
    };
  }, []);

  return null;
}
