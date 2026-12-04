# Portfolio — Christ Juvalin LESSENGUI

Portfolio professionnel construit avec Next.js App Router, React 19 et TypeScript.
Il présente le parcours, les compétences, les expériences, les projets, les engagements,
les publications, les récits et les informations de contact de Christ Juvalin LESSENGUI.

L’application privilégie des composants locaux réutilisables, des données centralisées,
des routes statiques ou générées dynamiquement, et des animations GSAP exécutées avec
un nettoyage explicite au démontage des composants.

## Architecture du projet

```text
src/
├── app/                 # Routes App Router, layouts, métadonnées, API et sitemap
├── components/          # Composants UI, navigation, héros, motion et formulaires
└── lib/                 # Contenus, données métier, SEO, liens sociaux et cas projets

public/
├── assets/              # Styles, images, scripts et ressources publiques historiques
├── documents_pdf/       # CV, attestations et documents téléchargeables
├── img/                 # Portraits, logos, ouvrages, projets et certifications
└── fonts/               # Polices locales utilisées par l'identité typographique
```

### Alias et configuration

- `@/*` pointe vers `src/*`, comme défini dans `tsconfig.json`.
- `src/app/layout.tsx` porte les éléments globaux : préloader, motion, header, transition de route et footer.
- `src/app/template.tsx` utilise les View Transitions de React pour les changements de route.
- `src/app/globals.css` contient les variables de couleurs, le système typographique et les styles globaux.
- `next.config.ts` configure les redirections historiques, les images et les options Next.js.
- `public/` est servi directement à partir des URLs commençant par `/`.

## Routes principales

| Route | Responsable | Contenu |
|---|---|---|
| `/` | `src/app/page.tsx` | Accueil, parcours académique, expériences, compétences, projets, actualités et contact |
| `/a-propos` | `src/app/[section]/page.tsx` | Profil et présentation personnelle |
| `/parcours` | `src/app/[section]/page.tsx` | Formation, expériences professionnelles et engagements |
| `/experiences` | `src/app/[section]/page.tsx` | Parcours professionnel interactif |
| `/projets` | `src/components/projects-page.tsx` | Réalisations, domaines de service, publications, certifications et contact |
| `/actualites` | `src/components/actualites-page.tsx` | Actualités filtrables, recherche, chronologie et réinitialisation |
| `/formations` | `src/app/formations/page.tsx` | Catalogue des formations |
| `/formations/[slug]` | `src/app/formations/[slug]/page.tsx` | Fiche détaillée d'une formation |
| `/stories/[slug]` | `src/app/stories/[slug]/page.tsx` | Six récits personnels, professionnels et citoyens |
| `/projets/[slug]` | `src/app/projets/[slug]/page.tsx` | Fiches détaillées des cas projets |
| `/experiences/[slug]` | `src/app/expces/[slug]/page.tsx` | Fiches détaillées des expériences |
| `/posts/fr` et `/posts/en` | `src/app/posts/*/page.tsx` | Plans éditoriaux SEO français et anglais |
| `/api/contact` | `src/app/api/contact/route.ts` | Réception et envoi du formulaire de contact |

Les routes `/services` et `/engagements` ont été remplacées par leur intégration dans
les pages `/projets` et `/parcours`. Les anciennes URLs sont redirigées depuis
`next.config.ts` ou les anciennes routes Next.js afin d'éviter les liens cassés.

## Organisation des données

- `src/lib/content.ts` centralise le menu, les parcours, les expériences, les engagements,
  les formations, les services, les publications, les récits et les compétences.
- `src/lib/project-cases.ts` contient les études de cas détaillées affichées dans Projets.
- `src/lib/social-links.ts` centralise les réseaux sociaux.
- `src/lib/site-seo.ts` produit les métadonnées, les URLs canoniques et les données structurées.
- `src/lib/histoire-de-ma-vie.json` fournit le contenu long du récit autobiographique.
- Les fichiers de données doivent rester les sources principales de contenu. Les composants
  affichent ces données sans dupliquer les textes de manière indépendante.

## Composants principaux

- `cinematic-hero.tsx` : en-tête cinématique partagé des pages internes.
- `home-hero.tsx` : héros de l'accueil, rôles rotatifs, portrait et statistiques défilantes.
- `academic-journey.tsx` : parcours académique numéroté inspiré d'un cahier.
- `experience-magazine.tsx` : chronologie interactive des expériences et engagements.
- `projects-page.tsx` : réalisations, domaines de contribution, publications et certificats.
- `actualites-page.tsx` : filtres, recherche, chronologie, résultats et état vide.
- `experience-showcase.tsx` : présentation détaillée des expériences professionnelles.
- `site-header.tsx` et `site-footer.tsx` : navigation globale et pied de page.
- `contact-form.tsx` : formulaire accessible relié à `/api/contact`.
- `motion-system.tsx`, `motion-experience.tsx` et `scroll-timeline.tsx` : révélations,
  parallax, Lenis, GSAP, ScrollTrigger et animations au défilement.

## Design, typographie et motion

Le site utilise une identité verte, claire et institutionnelle. Les modifications visuelles
doivent rester dans cette palette et ne pas introduire de nouvelle direction graphique.

Quatre familles typographiques sont centralisées dans `src/app/globals.css` :

- `Instrument Serif` : H1 et citations.
- `General Sans` : H2, H4 et boutons.
- `Sora` : H3, chiffres et statistiques.
- `Inter` : paragraphes, navigation, légendes et métadonnées.

Les polices locales General Sans sont stockées dans `public/fonts/`. Instrument Serif,
Inter et Sora sont chargées depuis leurs sources web déclarées dans la feuille globale,
avec des polices de remplacement adaptées.

Les animations sont limitées aux composants existants : GSAP conserve les ScrollTriggers,
Lenis synchronise le scroll, les médias réduisent ou désactivent les effets selon
`prefers-reduced-motion`, et les observateurs/écouteurs sont nettoyés au démontage.

## Assets

- Les images du portfolio proviennent principalement de `public/img/`.
- Les fichiers PDF sont servis depuis `public/documents_pdf/`.
- Les logos des organisations se trouvent dans `public/img/logo entreprise/`.
- Les ressources statiques historiques sont disponibles dans `assets/` et `public/assets/`.
- Ne pas ajouter une image ou un logo externe lorsque une ressource locale existe déjà.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Depuis le dossier parent du projet, les mêmes commandes sont disponibles via les scripts
racine `npm run dev`, `npm run build` et `npm run typecheck`.

## Vérifications et production

```bash
npm run typecheck
npm run build
npm start
```

Le portfolio principal est organisé en sections dans `src/app/page.tsx`. Les contenus
réutilisables sont centralisés dans `src/lib/content.ts`, et les composants de navigation
et de contact dans `src/components/`. Le composant `src/components/cinematic-hero.tsx`
assure une identité cohérente sur les routes dynamiques de projets, d'expériences et de récits.
Les sections de Services sont désormais intégrées à Projets et les Engagements à Parcours.
Les anciens fichiers HTML des pages converties ont été supprimés ; leurs anciennes URL
redirigent vers les routes Next.js correspondantes. Les pages historiques non converties
restent conservées.

## SEO et indexation

Les métadonnées par page, URLs canoniques, cartes Open Graph/Twitter, données structurées
`WebSite`/`ProfilePage`/`Person`, sitemap, robots et fichier `llms.txt` sont générés ou
servis par l’application. Les règles robots autorisent les robots de recherche et de
récupération nommés, tout en demandant aux robots identifiés pour l’entraînement de ne pas
accéder au site. Ces règles expriment une préférence de crawl et ne constituent pas une
mesure de contrôle d’accès.

Les contenus SEO ajoutés incluent :
- pages long-tail FR/EN ciblées sur l’identité, l’ingénierie et le leadership ;
- planning éditorial sur 90 jours ;
- bios SEO prêtes à être utilisées sur LinkedIn, X, Facebook et TikTok ;
- checklist de soumission à Google Search Console et Bing Webmaster Tools.

Après déploiement, consulter [SEO-PLAN.md](./SEO-PLAN.md), [CHECKLIST-SEARCH-CONSOLE-BING.md](./CHECKLIST-SEARCH-CONSOLE-BING.md), [SEO-PROFILES-BIO.md](./SEO-PROFILES-BIO.md) et [PLAN-PUBLICATION-90-JOURS.md](./PLAN-PUBLICATION-90-JOURS.md) pour valider l’indexation et la présence publique du site.

## Formulaire de contact et e-mails

Le formulaire existant envoie les données du visiteur à `POST /api/contact`. Le serveur
utilise exclusivement le SDK Resend pour transmettre la notification à
`christlessengui01@gmail.com`, avec l’adresse du visiteur comme `Reply-To`, puis lui
adresser une confirmation. La clé API reste côté serveur. Les messages sont conservés
sans troncature dans la limite technique d’une requête de 1 Mio.

Pour le développement local, renseigner dans `.env.local` :

- `RESEND_API_KEY` : clé API Resend, uniquement côté serveur ;
- l’adresse expéditrice est fixée à `onboarding@resend.dev` dans la route de contact ;
- `CONTACT_EMAIL` : `christlessengui01@gmail.com` ;
- `URL_DU_SITE` : URL HTTPS canonique du site (`SITE_URL` reste accepté en alias).

Ne jamais versionner `.env.local` ni transmettre la clé API dans le code ou le navigateur.
En production, définir ces variables dans les paramètres Vercel (`Production`, ainsi que
`Preview` si nécessaire), puis redéployer. L’adresse de test `onboarding@resend.dev` peut
être limitée par Resend aux destinataires autorisés du compte ; pour envoyer à d’autres
destinataires, vérifier un domaine dans Resend et configurer son adresse expéditrice.

Les profils Facebook, LinkedIn, X, WhatsApp et TikTok réutilisent les liens déjà présents
dans le site. `FACEBOOK_URL`, `LINKEDIN_URL`, `X_URL`, `WHATSAPP_URL` et `TIKTOK_URL`
permettent de les remplacer. Instagram et YouTube ne sont inclus dans la confirmation que
si `INSTAGRAM_URL` et `YOUTUBE_URL` sont renseignés avec leurs véritables URL HTTPS.

La route vérifie les champs existants (nom, e-mail, objet, message), filtre un champ
honeypot, limite les soumissions à cinq par adresse IP et par fenêtre de 15 minutes et
gère les reprises avec une clé d’idempotence. Ces deux protections en mémoire sont
locales à chaque processus Node et ne constituent pas un quota partagé/durable entre
instances serverless ; pour un trafic réparti ou une exigence anti-spam renforcée,
brancher un stockage de limitation/idempotence partagé avant la mise à l’échelle. Le
serveur limite la taille de requête à 1 Mio pour protéger ses ressources, sans limiter
les champs individuellement ni tronquer leur contenu.

Après configuration, tester une soumission depuis le site et vérifier la réception dans
la boîte de réception et les spams, le `Reply-To`, puis la confirmation visiteur. Une
acceptation par l’API Resend confirme sa prise en charge, pas la livraison finale. Le
build du projet ne remplace pas ce test réel.
