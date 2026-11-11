"use client";

import { usePathname } from "next/navigation";

function isProjectsPath(pathname: string) {
  return pathname === "/projets" || pathname.startsWith("/projets/");
}

export function FooterIdentityCopy() {
  const pathname = usePathname();
  const isProjectsPage = isProjectsPath(pathname);

  return (
    <p>
      {isProjectsPage
        ? "Innovation, création et engagement au service des communautés. Basé à Brazzaville, République du Congo."
        : "Ingénierie, innovation et engagement au service des communautés. Basé à Brazzaville, République du Congo."}
    </p>
  );
}

export function FooterIdentityTagline() {
  const pathname = usePathname();

  return (
    <span>
      {isProjectsPath(pathname)
        ? "Innovation · Création · Leadership"
        : "Ingénierie · Innovation · Leadership"}
    </span>
  );
}
