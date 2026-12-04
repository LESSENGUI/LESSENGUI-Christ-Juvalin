"use client";

import { useEffect, useState } from "react";

export function SitePreloader() {
  const [progress, setProgress] = useState(8);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setComplete(true);
      return;
    }

    let progressTimer = window.setInterval(() => {
      setProgress((current) => Math.min(current + (current < 72 ? 9 : 4), 94));
    }, 120);

    const finish = () => {
      window.clearInterval(progressTimer);
      setProgress(100);
      window.setTimeout(() => setComplete(true), 220);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.clearInterval(progressTimer);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (complete) {
    return null;
  }

  return (
    <div className="site-preloader" role="status" aria-label="Chargement du portfolio">
      <div className="site-preloader__identity">
        <span className="site-preloader__mark" aria-hidden="true">CJ</span>
        <span className="site-preloader__name">Christ Juvalin LESSENGUI</span>
      </div>
      <div className="site-preloader__track" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <span className="site-preloader__value" aria-hidden="true">{progress}</span>
    </div>
  );
}
