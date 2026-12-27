import type { Lang } from './index';

// Tous les textes de l'interface, par langue. Les textes longs des données sont dans src/data/ et src/data/fr/.
const en = {
  meta: {
    defaultDescription:
      'Senior .NET and Blazor developer in Brussels (freelance). Business applications for public institutions and energy companies: WPF to Blazor, Keycloak, Azure.',
    imageAlt: 'Johnny Kamnang, senior .NET and Blazor developer in Brussels',
    jobTitle: 'Senior .NET & Blazor Developer',
    backToTop: 'Back to top',
    toggleTheme: 'Toggle Theme',
    switchLanguage: 'Français',
    switchLanguageLabel: 'Voir ce site en français',
  },
  nav: { home: 'Home', career: 'Career', projects: 'Projects', tech: 'Tech', contact: 'Contact', blog: 'Blog', mobile: 'Mobile', website: 'Website' },
  home: { hello: "Hello, I'm", resume: 'View Resume', resumeHint: 'Opens the PDF on Google Drive' },
  career: { title: 'Career', subtitle: 'A brief overview of my career' },
  projects: {
    title: 'Featured Projects',
    subtitle: 'A selection of professional work, published apps, and experimental prototypes.',
    open: 'Open',
  },
  tech: {
    title: 'Tech Stack',
    subtitle: 'Breakdown of my technical skills, categorized by domain and proficiency',
    expert: 'Expert',
    proficient: 'Proficient',
    beginner: 'Beginner',
  },
  contact: {
    title: 'Contact Me',
    subtitle: "Feel free to reach out. I'm always open to discussing new projects and opportunities.",
    builtUsing: 'Built using ',
    theme: 'Career Portfolio Theme',
  },
  backToProjects: 'Back to projects',
  challenge: 'Challenge',
  result: 'Result',
  mobile: {
    metaTitle: 'Mobile Project - Johnny Kamnang',
    metaDescription:
      'Music quiz apps for Android, iOS and Windows built with Xamarin, with more than 150,000 downloads in total across 3 platforms.',
    badge: 'Mobile Application',
    title: 'Mobile App',
    intro:
      'A performant mobile experience designed for iOS and Android, with clear flows, reliable API integration, and a polished interface that stays easy to use on small screens.',
    platform: 'Platform',
    platformValue: 'iOS and Android',
    stack: 'Stack',
    stackValue: 'Xamarin, MAUI, REST API',
    downloads: 'Downloads',
    downloadsValue: '150,000+ in total across 3 platforms',
    challenge:
      'The project centers on turning a compact mobile flow into something dependable: quick loading, readable information hierarchy, and touch-friendly actions across device sizes.',
    result:
      'The final direction emphasizes reusable UI patterns, stable navigation, and API-driven content that can scale without making the interface feel heavy.',
    listTitle: 'Mobile Applications',
    listSubtitle: 'Three mobile projects built around focused music experiences.',
    cardBadge: 'Mobile App',
    previewAlt: 'Mobile project',
    screenshot: 'screenshot',
    apps: [
      'Music trivia on African music, with goodies inside. More than 15,000 downloads.',
      'Trivia on Michael Jackson, his music and lyrics, with goodies inside. More than 25,000 downloads.',
      'Music trivia on French music, with goodies inside. More than 35,000 downloads.',
    ],
  },
  website: {
    metaTitle: 'Website Project - Johnny Kamnang',
    metaDescription:
      'Showcase websites built for clients: engineering firms, aerial photography, a tire shop, a grocery store and more, in HTML, CSS and JavaScript.',
    badge: 'Published Website',
    title: 'Website showroom',
    intro:
      'An old-fashioned web project focused on performance, responsive presentation, and a clear technical portfolio experience, built with HTML, CSS, and JavaScript.',
    platform: 'Platform',
    platformValue: 'Responsive web',
    stack: 'Stack',
    stackValue: 'HTML, CSS, JS',
    focus: 'Focus',
    focusValue: 'SEO and speed',
    challenge:
      'The goal is to keep the site lightweight while presenting project information, identity, and calls to action without adding friction to the browsing experience.',
    result:
      'The page structure stays easy to extend, preserves the existing visual language, and gives each project a dedicated space beyond the one-page portfolio.',
    listTitle: 'Client Websites',
    listSubtitle: 'A selection of websites created for clients, each with room for context, stack, and a live link.',
    cardBadge: 'Client Website',
    previewAlt: 'Website project preview',
    preview: 'website preview',
    openSite: 'Open website',
    descriptions: {
      daedalus:
        'Showcase website for Daedalus Engineering presenting its expertise in engineering, consumable product design, radiochemistry, mold design and plastic injection, and high-precision machining.',
      cloudpix:
        'Showcase website for CloudPix, specializing in aerial and semi-aerial photography services for businesses, municipalities, advertising, media, insurance, tourism, and private clients. Images are captured using helicopters, paramotors, drones, and hexacopters.',
      schwarzline: 'Showcase website for Schwarzline, specializing in tires and vehicle maintenance services.',
      tshouly:
        'Showcase website for Tshouly Concept, a Belgian company specializing in talent development and coaching for individuals and businesses, with the slogan: “Luxury to Design Your Own Life.”',
      legendcar: 'Showcase website for Legend Cars, specializing in luxury car rental services.',
      carrefour: 'Website for Carrefour Express Puits-en-Sock, a neighborhood grocery store located in Liège.',
      aerotech:
        'Showcase website for Aerotech, a company specializing in engineering and consulting services for the civil and military aerospace industry.',
      evolve: 'Showcase website for Evolve, a company specializing in electromechanical engineering services.',
      ztech: 'Corporate website for Ztech Engineering, a multidisciplinary engineering and design consultancy firm.',
    } as Record<string, string>,
  },
  blog: {
    metaTitle: 'Blog | Johnny Kamnang',
    metaDescription:
      'Articles by Johnny Kamnang, senior .NET and Blazor developer in Brussels: .NET, Blazor, Keycloak, Azure and software development.',
    badge: 'Blog',
    title: 'Articles',
    intro: 'Notes and lessons learned from building business applications with .NET and Blazor.',
    blogger: 'Older articles on Blogger',
    empty: 'New articles are coming soon. In the meantime, you can read my older articles on Blogger.',
    back: 'Back to blog',
    draft: 'Draft',
    articleIn: 'Article in English',
  },
  notFound: {
    metaTitle: 'Page not found | Johnny Kamnang',
    metaDescription: 'This page does not exist. Back to the portfolio of Johnny Kamnang, senior .NET and Blazor developer in Brussels.',
    badge: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved. You can go back to the home page or browse my work.',
    home: 'Back to home',
    projects: 'See my projects',
    contact: 'Contact me',
  },
};

const fr: typeof en = {
  meta: {
    defaultDescription:
      "Développeur senior .NET et Blazor à Bruxelles (freelance). Applications métier pour institutions publiques et sociétés d'énergie : de WPF à Blazor, Keycloak, Azure.",
    imageAlt: 'Johnny Kamnang, développeur senior .NET et Blazor à Bruxelles',
    jobTitle: 'Développeur .NET & Blazor senior',
    backToTop: 'Retour en haut',
    toggleTheme: 'Changer de thème',
    switchLanguage: 'English',
    switchLanguageLabel: 'View this site in English',
  },
  nav: { home: 'Accueil', career: 'Parcours', projects: 'Projets', tech: 'Tech', contact: 'Contact', blog: 'Blog', mobile: 'Mobile', website: 'Sites web' },
  home: { hello: 'Bonjour, je suis', resume: 'Voir le CV', resumeHint: 'Ouvre le PDF sur Google Drive' },
  career: { title: 'Parcours', subtitle: 'Un aperçu de mon parcours professionnel' },
  projects: {
    title: 'Projets à la une',
    subtitle: 'Une sélection de travaux professionnels, d\'applications publiées et de prototypes.',
    open: 'Ouvrir',
  },
  tech: {
    title: 'Compétences techniques',
    subtitle: 'Mes compétences techniques, classées par domaine et par niveau',
    expert: 'Expert',
    proficient: 'Confirmé',
    beginner: 'Débutant',
  },
  contact: {
    title: 'Me contacter',
    subtitle: "N'hésitez pas à m'écrire. Je suis toujours ouvert à discuter de nouveaux projets et opportunités.",
    builtUsing: 'Réalisé avec ',
    theme: 'Career Portfolio Theme',
  },
  backToProjects: 'Retour aux projets',
  challenge: 'Défi',
  result: 'Résultat',
  mobile: {
    metaTitle: 'Projet mobile - Johnny Kamnang',
    metaDescription:
      'Applications de quiz musical pour Android, iOS et Windows, développées avec Xamarin, avec plus de 150 000 téléchargements au total sur 3 plateformes.',
    badge: 'Application mobile',
    title: 'Application mobile',
    intro:
      "Une expérience mobile performante pour iOS et Android, avec des parcours clairs, une intégration d'API fiable et une interface soignée, facile à utiliser sur petit écran.",
    platform: 'Plateforme',
    platformValue: 'iOS et Android',
    stack: 'Technologies',
    stackValue: 'Xamarin, MAUI, API REST',
    downloads: 'Téléchargements',
    downloadsValue: 'Plus de 150 000 au total sur 3 plateformes',
    challenge:
      "Le projet consiste à transformer un parcours mobile compact en quelque chose de fiable : chargement rapide, hiérarchie de l'information lisible et actions adaptées au tactile, sur toutes les tailles d'écran.",
    result:
      "L'orientation finale privilégie des composants d'interface réutilisables, une navigation stable et un contenu piloté par API, qui peut grandir sans alourdir l'interface.",
    listTitle: 'Applications mobiles',
    listSubtitle: 'Trois projets mobiles construits autour d\'expériences musicales ciblées.',
    cardBadge: 'Application mobile',
    previewAlt: 'Projet mobile',
    screenshot: "capture d'écran",
    apps: [
      'Quiz sur la musique africaine, avec des cadeaux à gagner. Plus de 15 000 téléchargements.',
      'Quiz sur Michael Jackson, sa musique et ses paroles, avec des cadeaux à gagner. Plus de 25 000 téléchargements.',
      'Quiz sur la musique française, avec des cadeaux à gagner. Plus de 35 000 téléchargements.',
    ],
  },
  website: {
    metaTitle: 'Projet web - Johnny Kamnang',
    metaDescription:
      "Sites vitrines réalisés pour des clients : bureaux d'ingénierie, photographie aérienne, garage de pneus, supermarché et plus, en HTML, CSS et JavaScript.",
    badge: 'Site web publié',
    title: 'Vitrine de sites web',
    intro:
      "Un projet web à l'ancienne, centré sur la performance, l'affichage adaptatif et un portfolio technique clair, réalisé en HTML, CSS et JavaScript.",
    platform: 'Plateforme',
    platformValue: 'Web adaptatif',
    stack: 'Technologies',
    stackValue: 'HTML, CSS, JS',
    focus: 'Priorité',
    focusValue: 'SEO et rapidité',
    challenge:
      "L'objectif est de garder le site léger tout en présentant les informations du projet, l'identité et les appels à l'action, sans gêner la navigation.",
    result:
      "La structure des pages reste facile à étendre, conserve le langage visuel existant et donne à chaque projet un espace dédié, au-delà du portfolio d'une seule page.",
    listTitle: 'Sites web clients',
    listSubtitle: "Une sélection de sites réalisés pour des clients, chacun avec son contexte, ses technologies et un lien vers le site.",
    cardBadge: 'Site web client',
    previewAlt: 'Aperçu du projet web',
    preview: 'aperçu du site',
    openSite: 'Ouvrir le site',
    descriptions: {
      daedalus:
        "Site vitrine de Daedalus Engineering, qui présente son expertise en ingénierie, conception de produits consommables, radiochimie, conception de moules et injection plastique, et usinage de haute précision.",
      cloudpix:
        "Site vitrine de CloudPix, spécialisé dans la photographie aérienne et semi-aérienne pour les entreprises, les communes, la publicité, les médias, les assurances, le tourisme et les particuliers. Les images sont prises en hélicoptère, paramoteur, drone et hexacoptère.",
      schwarzline: "Site vitrine de Schwarzline, spécialisé dans les pneus et l'entretien de véhicules.",
      tshouly:
        "Site vitrine de Tshouly Concept, une société belge spécialisée dans le développement des talents et le coaching pour particuliers et entreprises, avec le slogan : « Luxury to Design Your Own Life ».",
      legendcar: 'Site vitrine de Legend Cars, spécialisé dans la location de voitures de luxe.',
      carrefour: "Site de Carrefour Express Puits-en-Sock, un supermarché de quartier situé à Liège.",
      aerotech:
        "Site vitrine d'Aerotech, une société spécialisée dans les services d'ingénierie et de conseil pour l'industrie aérospatiale civile et militaire.",
      evolve: "Site vitrine d'Evolve, une société spécialisée dans les services d'ingénierie électromécanique.",
      ztech: "Site d'entreprise de Ztech Engineering, un bureau d'études pluridisciplinaire en ingénierie et en conception.",
    },
  },
  blog: {
    metaTitle: 'Blog | Johnny Kamnang',
    metaDescription:
      'Articles de Johnny Kamnang, développeur senior .NET et Blazor à Bruxelles : .NET, Blazor, Keycloak, Azure et développement logiciel.',
    badge: 'Blog',
    title: 'Articles',
    intro: "Notes et enseignements tirés de la création d'applications métier avec .NET et Blazor.",
    blogger: 'Anciens articles sur Blogger',
    empty: 'De nouveaux articles arrivent bientôt. En attendant, vous pouvez lire mes anciens articles sur Blogger.',
    back: 'Retour au blog',
    draft: 'Brouillon',
    articleIn: 'Article en français',
  },
  notFound: {
    metaTitle: 'Page introuvable | Johnny Kamnang',
    metaDescription: 'Cette page n\'existe pas. Retour au portfolio de Johnny Kamnang, développeur senior .NET et Blazor à Bruxelles.',
    badge: 'Erreur 404',
    title: 'Page introuvable',
    text: "La page que vous cherchez n'existe pas ou a été déplacée. Vous pouvez retourner à l'accueil ou parcourir mes réalisations.",
    home: "Retour à l'accueil",
    projects: 'Voir mes projets',
    contact: 'Me contacter',
  },
};

export const ui = { en, fr };
export function useUi(lang: Lang) {
  return ui[lang];
}
