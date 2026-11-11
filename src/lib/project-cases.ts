export type ProjectArea =
  | "Maintenance industrielle"
  | "Solutions numériques"
  | "Leadership & développement";

export type ProjectCaseStudy = {
  slug: string;
  area: ProjectArea;
  title: string;
  organization?: string;
  period?: string;
  summary: string;
  context: string;
  contribution?: string;
  objective?: string;
  methods?: string[];
  actions?: string[];
  documentedOutputs?: string[];
  skills?: string[];
  image?: string;
  imageAlt?: string;
  externalUrl?: string;
  externalLabel?: string;
  note?: string;
  reference?: {
    label: string;
    href: string;
  };
};

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "soutireuse-k123-626",
    area: "Maintenance industrielle",
    title: "Analyse et optimisation du fonctionnement de la soutireuse K-123-626",
    organization: "BRALICO — Brasseries et Limonaderies du Congo",
    period: "Août – septembre 2025",
    summary:
      "Étude technique publiée sur le fonctionnement de la soutireuse K-123-626, réalisée dans le cadre du stage chez BRALICO.",
    context:
      "Le travail s’inscrit dans un environnement industriel de production et de conditionnement de boissons. L’étude porte sur le fonctionnement de la soutireuse K-123-626 et sur la documentation des observations et pistes d’amélioration.",
    contribution:
      "Analyse du fonctionnement de l’équipement, exploitation de l’historique des pannes et documentation du mode opératoire à partir des observations de terrain et des fiches techniques disponibles.",
    objective:
      "Analyser le fonctionnement de la soutireuse K-123-626 et étudier des pistes d’optimisation.",
    methods: [
      "Méthode des 5 Pourquoi",
      "Méthode Symptôme-Cause-Remède",
      "Fiches de retour d’expérience (REX)",
    ],
    actions: [
      "Étudier le fonctionnement de la soutireuse K-123-626.",
      "Exploiter l’historique des pannes et le mode opératoire.",
      "Documenter les observations techniques et les pistes d’amélioration.",
    ],
    documentedOutputs: [
      "Étude publiée consacrée à la soutireuse K-123-626.",
      "Analyse documentée du fonctionnement de l’équipement.",
    ],
    skills: [
      "Maintenance mécanique",
      "Analyse des pannes",
      "Documentation technique",
      "Suivi des équipements industriels",
    ],
    image: "/img/BRALICO EN FRANCAIS.jpeg",
    imageAlt: "Couverture française de l’étude sur la soutireuse K-123-626",
    reference: {
      label: "Consulter l’ouvrage publié",
      href: "https://morebooks.de/shop-ui/shop/search?q=978-66-30-13132-1&page=1",
    },
  },
  {
    slug: "site-web-ong-bk",
    area: "Solutions numériques",
    title: "Site web de l’ONG-BK",
    organization: "ONG-BK",
    summary:
      "Site public de l’ONG-BK, présenté parmi les réalisations numériques du portfolio.",
    context:
      "Le site de l’organisation est accessible en ligne. Les contenus disponibles dans le portfolio ne précisent pas le périmètre fonctionnel ni les responsabilités individuelles liés à sa réalisation.",
    image: "/img/logo%20entreprise/Logo%20ONG%20BK.png",
    imageAlt: "Logo de l’ONG-BK",
    externalUrl: "https://ongbk.vercel.app/",
    externalLabel: "Visiter le site de l’ONG-BK",
    note:
      "La fiche se limite aux informations disponibles et ne prête pas de fonctionnalités ou de rôle qui ne sont pas documentés.",
  },
  {
    slug: "plateforme-stem-adelphi",
    area: "Solutions numériques",
    title: "Plateforme de formation et programmes STEM",
    organization: "Adelphi Holding",
    period: "Depuis mars 2025",
    summary:
      "Contribution à une plateforme de formation en ligne et à des programmes STEM destinés aux jeunes du Congo et de la République démocratique du Congo.",
    context:
      "Les programmes documentés portent sur le codage, la cybersécurité, la business intelligence et la robotique VEX IQ.",
    contribution:
      "Supervision de la conception, du développement et du déploiement de la plateforme et des programmes ; coordination des équipes techniques et pédagogiques ; conception et animation de formations.",
    actions: [
      "Structurer les modules et les contenus numériques.",
      "Animer des formations en développement web, programmation, cybersécurité, business intelligence et robotique VEX IQ.",
      "Encadrer des jeunes dans les activités de robotique, de codage et de technologies émergentes.",
    ],
    skills: [
      "Formation numérique",
      "Développement web",
      "Programmation",
      "Cybersécurité",
      "Business intelligence",
      "Robotique VEX IQ",
    ],
    image: "/img/logo%20entreprise/Adelphi%20holding.jpeg",
    imageAlt: "Logo d’Adelphi Holding",
    note:
      "Aucun lien public vers la plateforme n’est renseigné dans les contenus disponibles.",
  },
  {
    slug: "assises-divenie",
    area: "Leadership & développement",
    title: "Assises de Divenié",
    organization: "Initiatives communautaires",
    period: "18–21 août 2024",
    summary:
      "Dialogue communautaire organisé à Divenié pour prévenir les tensions postélectorales et renforcer la paix, la cohésion sociale et la tolérance politique.",
    context:
      "La rencontre a réuni des autorités, des forces de sécurité, des sages et des chefs de quartiers autour du dialogue communautaire.",
    contribution:
      "Initiation et organisation du dialogue communautaire.",
    documentedOutputs: [
      "Rencontre organisée du 18 au 21 août 2024.",
      "230 participants mentionnés dans le bilan disponible.",
    ],
    skills: [
      "Organisation communautaire",
      "Dialogue et cohésion sociale",
      "Mobilisation des parties prenantes",
    ],
  },
  {
    slug: "ndossi-one-2023",
    area: "Leadership & développement",
    title: "3ᵉ édition de NDOSSI ONE",
    organization: "Université Denis Sassou Nguesso",
    period: "3–7 octobre 2023",
    summary:
      "Programme de cinq jours consacré à la promotion des sciences, des technologies et des STEM.",
    context:
      "L’événement s’est tenu à l’Université Denis Sassou Nguesso.",
    contribution:
      "Coordination d’un programme de cinq jours à l’Université Denis Sassou Nguesso.",
    documentedOutputs: [
      "25 activités mentionnées dans le bilan disponible.",
      "Plus de 6 000 étudiants touchés selon les informations du portfolio.",
    ],
    skills: [
      "Coordination d’événements",
      "Promotion des sciences et des technologies",
      "Mobilisation étudiante",
    ],
    image: "/img/Certificat%20ndossi%20one%202023.png",
    imageAlt: "Attestation liée à la semaine des activités scientifiques 2023",
  },
  {
    slug: "kits-scolaires-niari",
    area: "Leadership & développement",
    title: "Distribution de kits scolaires dans le Niari",
    organization: "ONG-BK",
    period: "30 septembre 2024",
    summary:
      "Distribution de kits scolaires organisée dans le département du Niari pour le compte de l’ONG-BK.",
    context:
      "L’action s’inscrit dans les initiatives éducatives de l’ONG-BK dans le département du Niari.",
    contribution:
      "Coordination de la distribution de kits scolaires.",
    skills: [
      "Coordination d’activités",
      "Organisation logistique",
      "Action éducative communautaire",
    ],
  },
  {
    slug: "ensp-connecte",
    area: "Leadership & développement",
    title: "ENSP-Connecte",
    organization: "École Nationale Supérieure Polytechnique — Université Marien Ngouabi",
    period: "30 avril 2025",
    summary:
      "Événement organisé à l’Université Marien Ngouabi, à Brazzaville.",
    context:
      "La rencontre s’est tenue à l’École Nationale Supérieure Polytechnique.",
    contribution: "Organisation de l’événement ENSP-Connecte.",
    skills: ["Organisation d’événement", "Coordination académique"],
  },
];
