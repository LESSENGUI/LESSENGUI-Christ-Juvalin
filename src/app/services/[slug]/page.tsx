import { notFound, redirect } from "next/navigation";
import { CinematicHero } from "@/components/cinematic-hero";
import { serviceDetails } from "@/lib/content";
import { createPageMetadata } from "@/lib/site-seo";

const serviceHeroLines: Record<string, string> = {
  "innovation-technologique": "L’innovation au service de l’impact.",
  "gestion-projets": "Piloter avec méthode. Transformer durablement.",
  "developpement-web-digital": "Le numérique au service des idées.",
  "formation-stem-robotique": "Former aujourd’hui. Révéler demain.",
  "maintenance-industrielle": "Fiabiliser l’industrie. Faire avancer l’avenir.",
  "leadership-gouvernance": "Rassembler les talents. Agir ensemble.",
};

const serviceHeroImages: Record<string, string> = {
  "innovation-technologique": "/img/christ1.jpg",
  "gestion-projets": "/img/Lessengui%20img1.jpg",
  "developpement-web-digital": "/assets/img/services.jpg",
  "formation-stem-robotique": "/img/christ2.jpg",
  "leadership-gouvernance": "/img/christ1.jpg",
};

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceDetails.find((entry) => entry.slug === slug);

  if (!service) {
    notFound();
  }

  return createPageMetadata({
    title: service.title,
    description: service.summary,
    pathname: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  redirect("/projets#domaines-services");

  return null;
}
