"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, stories } from "@/lib/content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link
        className="brand"
        href="/"
        aria-label="Christ Juvalin LESSENGUI — accueil"
        onClick={() => setMenuOpen(false)}
        transitionTypes={["nav-back"]}
      >
        <span className="brand-mark">CJ</span>
        <span className="brand-copy">
          <strong>
            Christ Juvalin <em>LESSENGUI</em>
          </strong>
          <small>Technicien supérieur&nbsp; · &nbsp;Leader&nbsp; · &nbsp;Citoyen du monde</small>
        </span>
      </Link>

      <button
        ref={menuToggleRef}
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        id="main-navigation"
        aria-label="Navigation principale"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                ? "page"
                : undefined
            }
            transitionTypes={item.href === "/" ? ["nav-back"] : ["nav-forward"]}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <details className="story-menu">
          <summary aria-current={pathname.startsWith("/stories/") ? "page" : undefined}>
            Récits <span aria-hidden="true">⌄</span>
          </summary>
          <div className="story-menu-panel">
            {stories.map((story) => (
              <Link
                key={story.href}
                href={story.href}
                transitionTypes={["nav-forward"]}
                onClick={() => setMenuOpen(false)}
              >
                {story.title}
              </Link>
            ))}
          </div>
        </details>
        <a className="mobile-cv" href="/documents_pdf/CV%20LESSENGUI%20Christ%20Juvalin_French.pdf">
          CV en français <span aria-hidden="true">↓</span>
        </a>
      </nav>

      <a className="header-cta" href="/documents_pdf/CV%20LESSENGUI%20Christ%20Juvalin_French.pdf">
        CV en français <span aria-hidden="true">↓</span>
      </a>
    </header>
  );
}
