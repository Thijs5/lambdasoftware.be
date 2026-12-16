// Lead with the business problem. Keep technical detail in the consulting section.
const city = 'Tienen';

export const site = {
  name: 'lambda_software',
  owner: 'Thijs Dickmans',
  email: 'hello@lambdasoftware.be',
  vatNote: 'BE0793.141.482',

  meta: {
    title: 'Lambda Software | Websites, integrations & custom software',
    description:
      'Lambda Software helps small and medium-sized businesses in Belgium take bookings online, cut manual work and connect existing tools with custom software.',
    ogImage: '/og.png',
    // Matches the text in og.png. Change both together.
    ogImageAlt: 'Lambda Software builds websites, integrations and custom software',
  },

  hero: {
    title: 'Lambda builds',
    services: ['websites', 'custom software', 'integrations', 'internal tools', 'automations'],
    body:
      'Every business works differently. Your website and software should fit the way you work, helping you save time, simplify processes and grow.',
    affordability: 'Custom software can be more affordable than you think. Sometimes a small improvement to your existing tools is all it takes.',
    cta: 'Discuss your project',
  },

  services: {
    heading: 'Services',
    items: [
      {
        title: 'Business websites',
        icon: 'browser',
        body:
          'Help visitors understand what you offer, find answers to their questions and get in touch from any device.',
      },
      {
        title: 'Software integrations',
        icon: 'plugs',
        body:
          'Enter data once. Your tools stay in sync, so everyone on your team has the latest information.',
      },
      {
        title: 'Custom applications',
        icon: 'modules',
        body:
          'Give your team an application that fits the way they work, so everyday tasks take fewer steps.',
      },
      {
        title: 'Workflow automation',
        icon: 'workflow',
        body:
          'Spend less time on routine follow-ups. Let software handle reminders and updates so you can focus on your customers.',
      },
      {
        title: 'Existing software',
        icon: 'layers',
        body:
          'Keep the software your team knows and make it faster, easier to use and better suited to your changing needs.',
      },
      {
        title: 'IT consulting',
        icon: 'conversation',
        body:
          'Choose where to invest your IT budget. Compare what each option costs and what it could save you in time or money.',
      },
    ],
  },

  stack: {
    heading: 'Consulting for development teams',
    lede:
      'Give your team extra development capacity for a release or migration. Lambda Software can take on a .NET API, a TypeScript interface or a cloud deployment while your developers focus on the rest of the project.',
    rows: [
      { label: 'backend', items: ['.NET Framework', '.NET Core', 'ASP.NET Core', 'C#'] },
      { label: 'frontend', items: ['TypeScript', 'Angular', 'Blazor'] },
      { label: 'data', items: ['SQL Server', 'EF Core', 'Dapper'] },
      { label: 'infrastructure', items: ['Docker', 'IIS', 'Azure', 'Azure Pipelines'] },
    ],
  },

  contact: {
    heading: 'Contact Lambda Software',
    body:
      'What takes up too much of your team’s time? Describe the problem or the project you have in mind. Lambda Software usually replies within two working days.',
    city,
    location: `${city}, Belgium. Remote elsewhere, on site when it helps.`,
    linkedin: 'https://be.linkedin.com/in/thijs-dickmans',
    cta: 'Discuss your project',
  },
} as const;

// GoatCounter site code (the MYCODE in MYCODE.goatcounter.com). Set only in the
// deploy workflow, so dev and local builds ship no analytics at all.
export const goatcounterCode: string | undefined = import.meta.env.PUBLIC_GOATCOUNTER_CODE;

const english = {
  ...site,
  lang: 'en', path: '/', language: 'English', locale: 'en_US',
  country: 'Belgium', job: 'Freelance fullstack software developer',
  ui: {
    skip: 'Skip to content', home: 'home', main: 'Main', languages: 'Language',
    consulting: 'Consulting', stack: 'Stack', email: 'Email', based: 'Based in',
    newTab: 'opens in a new tab', footer: 'Footer', top: 'Back to top',
    analytics: 'Visits and contact clicks are counted with', cookies: 'No cookies.',
  },
};

const french = {
  ...site,
  lang: 'fr', path: '/fr/', language: 'Français', locale: 'fr_BE',
  country: 'Belgique', job: 'Développeur full stack indépendant',
  ui: {
    skip: 'Aller au contenu', home: 'accueil', main: 'Navigation principale', languages: 'Langue',
    consulting: 'Conseil', stack: 'Technologies', email: 'E-mail', based: 'Adresse',
    newTab: 's’ouvre dans un nouvel onglet', footer: 'Pied de page', top: 'Haut de page',
    analytics: 'Les visites et les clics sur les liens de contact sont comptabilisés avec', cookies: 'Aucun cookie.',
  },
  meta: {
    ...site.meta,
    title: 'Lambda Software | Sites web, intégrations et logiciels sur mesure',
    description: 'Lambda Software aide les PME belges à gérer les réservations en ligne, à réduire les tâches manuelles et à connecter leurs outils grâce à des logiciels sur mesure.',
  },
  hero: {
    title: 'Lambda crée des',
    services: ['sites web', 'logiciels sur mesure', 'intégrations', 'outils internes', 'automatisations'],
    body: 'Chaque entreprise a sa façon de travailler. Votre site web et vos logiciels devraient s’adapter à la vôtre pour vous aider à gagner du temps, à simplifier vos processus et à développer votre activité.',
    affordability: 'Un logiciel sur mesure peut coûter moins cher que vous ne le pensez. Parfois, il suffit d’une petite amélioration de vos outils actuels.',
    cta: 'Parlons de votre projet',
  },
  services: {
    heading: 'Services',
    items: [
      {
        title: 'Sites web professionnels',
        icon: 'browser' as const,
        body: 'Aidez vos visiteurs à comprendre votre offre, à trouver des réponses et à vous contacter facilement, quel que soit leur appareil.',
      },
      {
        title: 'Intégration de logiciels',
        icon: 'plugs' as const,
        body: 'Saisissez vos données une seule fois. Vos logiciels se synchronisent pour que toute votre équipe dispose des mêmes informations à jour.',
      },
      {
        title: 'Applications sur mesure',
        icon: 'modules' as const,
        body: 'Réduisez le nombre d’étapes pour les tâches courantes grâce à une application adaptée aux habitudes de travail de votre équipe.',
      },
      {
        title: 'Automatisation des tâches',
        icon: 'workflow' as const,
        body: 'Consacrez plus de temps à vos clients en automatisant les tâches de suivi, comme les rappels et les mises à jour.',
      },
      {
        title: 'Amélioration de logiciels existants',
        icon: 'layers' as const,
        body: 'Gardez les logiciels que votre équipe connaît. Améliorez leurs performances et adaptez-les à l’évolution de vos besoins.',
      },
      {
        title: 'Conseil informatique',
        icon: 'conversation' as const,
        body: 'Comparez le coût de chaque solution au temps et à l’argent qu’elle pourrait vous faire gagner avant d’investir.',
      },
    ],
  },
  stack: {
    heading: 'Renfort pour les équipes de développement',
    lede: 'Renforcez votre équipe pour une mise en production ou une migration. Lambda Software peut prendre en charge une API .NET, une interface TypeScript ou un déploiement dans le cloud pendant que vos développeurs se concentrent sur le reste du projet.',
    rows: site.stack.rows.map(row => row.label === 'data' ? { ...row, label: 'données' } : row),
  },
  contact: {
    ...site.contact,
    heading: 'Contacter Lambda Software',
    body: 'Qu’est-ce qui prend trop de temps à votre équipe ? Décrivez votre problème ou votre projet. Lambda Software répond généralement dans les deux jours ouvrables.',
    city: 'Tirlemont',
    location: 'Tirlemont, Belgique. À distance ou sur place selon vos besoins.',
    cta: 'Parlons de votre projet',
  },
};

const dutch = {
  ...site,
  lang: 'nl', path: '/nl/', language: 'Nederlands', locale: 'nl_BE',
  country: 'België', job: 'Freelance fullstackontwikkelaar',
  ui: {
    skip: 'Ga naar de inhoud', home: 'startpagina', main: 'Hoofdnavigatie', languages: 'Taal',
    consulting: 'Advies', stack: 'Technologieën', email: 'E-mail', based: 'Locatie',
    newTab: 'opent in een nieuw tabblad', footer: 'Voettekst', top: 'Terug naar boven',
    analytics: 'We tellen bezoeken en klikken op contactlinks met', cookies: 'Zonder cookies.',
  },
  meta: {
    ...site.meta,
    title: 'Lambda Software | Websites, integraties en software op maat',
    description: 'Lambda Software helpt Belgische kmo’s met online boekingen, minder handwerk en het koppelen van bestaande tools via software op maat.',
  },
  hero: {
    title: 'Lambda bouwt',
    services: ['websites', 'software op maat', 'koppelingen', 'interne tools', 'automatiseringen'],
    body: 'Elk bedrijf werkt anders. Je website en software moeten passen bij jouw manier van werken. Zo bespaar je tijd, vereenvoudig je processen en kan je bedrijf groeien.',
    affordability: 'Software op maat kan goedkoper zijn dan je denkt. Soms volstaat een kleine aanpassing aan je bestaande tools.',
    cta: 'Bespreek je project',
  },
  services: {
    heading: 'Diensten',
    items: [
      {
        title: 'Bedrijfswebsites',
        icon: 'browser' as const,
        body: 'Laat bezoekers snel ontdekken wat je aanbiedt, een antwoord vinden op hun vragen en makkelijk contact opnemen, ook op hun smartphone.',
      },
      {
        title: 'Softwarekoppelingen',
        icon: 'plugs' as const,
        body: 'Voer gegevens maar één keer in. Je programma’s wisselen wijzigingen automatisch uit, zodat iedereen met dezelfde gegevens werkt.',
      },
      {
        title: 'Toepassingen op maat',
        icon: 'modules' as const,
        body: 'Met een toepassing die past bij je manier van werken, heeft je team minder stappen nodig voor dagelijkse taken.',
      },
      {
        title: 'Processen automatiseren',
        icon: 'workflow' as const,
        body: 'Hou meer tijd over voor je klanten. Laat je software automatisch herinneringen en updates versturen.',
      },
      {
        title: 'Bestaande software',
        icon: 'layers' as const,
        body: 'Blijf werken met de software die je team kent. Versnel tijdrovende taken en voeg functies toe naarmate je bedrijf groeit.',
      },
      {
        title: 'IT-advies',
        icon: 'conversation' as const,
        body: 'Bepaal waar je je IT-budget het best aan besteedt. Vergelijk wat elke oplossing kost en wat ze je bedrijf oplevert.',
      },
    ],
  },
  stack: {
    heading: 'Ondersteuning voor ontwikkelteams',
    lede: 'Versterk je team tijdens een release of migratie. Lambda Software kan een .NET-API, een TypeScript-interface of een uitrol in de cloud voor zijn rekening nemen terwijl je ontwikkelaars zich op de rest van het project richten.',
    rows: site.stack.rows.map(row => row.label === 'infrastructure' ? { ...row, label: 'infrastructuur' } : row),
  },
  contact: {
    ...site.contact,
    heading: 'Neem contact op met Lambda Software',
    body: 'Waar verliest je team te veel tijd mee? Beschrijf je probleem of het project dat je voor ogen hebt. Lambda Software antwoordt doorgaans binnen twee werkdagen.',
    location: `${city}, België. Op afstand of ter plaatse als dat helpt.`,
    cta: 'Bespreek je project',
  },
};

export const pages = [english, french, dutch];
export type LocalizedSite = (typeof pages)[number];
