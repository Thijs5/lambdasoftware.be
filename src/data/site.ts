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
      'Make it easier for customers to book online and give your team less paperwork. Custom software can be more affordable than you think, especially when a small addition to your existing tools is all you need.',
    cta: 'Discuss your project',
  },

  services: {
    heading: 'Services',
    items: [
      {
        title: 'Business websites',
        body:
          'Let customers see your work, request a quote or book an appointment after hours. A new website or a redesign can make those steps easy on a phone.',
      },
      {
        title: 'Software integrations',
        body:
          'Stop entering the same order twice. Connect your webshop to your accounting software so every sale creates a draft invoice ready for review.',
      },
      {
        title: 'Custom applications',
        body:
          'See which jobs need attention without searching through spreadsheets. A repair shop, for example, can track parts and assign work from one screen.',
      },
      {
        title: 'Workflow automation',
        body:
          'Spend less time chasing routine tasks. Send appointment reminders automatically and get a weekly report showing which orders need follow-up.',
      },
      {
        title: 'Existing software',
        body:
          'Keep the software your team knows. Fix slow screens, add missing features and roll out upgrades in stages to limit disruption.',
      },
      {
        title: 'IT consulting',
        body:
          'Find out whether a small change to your current software could save you the cost of a new system. Compare the options before committing to a build.',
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
