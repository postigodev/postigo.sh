import { identity } from './portfolio';

export const homeNote = 'Currently working on my senior research in psychology and preparing for graduate school.';

export const aboutContent = {
  intro: 'I am an undergraduate researcher studying Psychology and Computer Science at Knox College. I am interested in how psychological mechanisms interact with social, cultural, ecological, and material conditions, and how human behavior can reproduce or transform those conditions.',
  interests: [
    { title: 'Evolution, culture, and human behavior', description: 'How human behavior varies across ecological, cultural, and historical contexts.' },
    { title: 'Social inference and interpersonal relationships', description: 'How people interpret social information, infer motives, and evaluate others.' },
    { title: 'Identity, status, and social organization', description: 'How social hierarchies, institutions, and access to resources shape human relationships and collective behavior.' },
  ],
  computing: 'Alongside my research interests, I build software and explore computational methods for experimental design, data analysis, and reproducibility.',
} as const;

interface ResumeSection {
  title: string;
  entries: readonly { title: string; metadata?: string; description?: string; detail?: string }[];
}

const sections: readonly ResumeSection[] = [
  {
    title: 'Education',
    entries: [
      {
        title: 'Knox College',
        metadata: 'Expected graduation: June 2027 · Galesburg, Illinois',
        description: 'Psychology & Computer Science',
      },
    ],
  },
  {
    title: 'Research Experience',
    entries: [
      {
        title: 'Senior Research in Psychology',
        metadata: '2026–2027 · In progress · Proposed study',
        description: 'Conversational context and the romantic value of social endorsement.',
        detail: 'Faculty mentor: Morgan Snyder-Olson',
      },
      {
        title: 'Undergraduate Researcher — Evolutionary Psychology',
        metadata: 'Fall 2026',
        description: 'Experimental research on spicy food choice and social perception.',
        detail: 'Instructor: Hannah K. Bradshaw',
      },
      {
        title: 'Undergraduate Research Assistant',
        metadata: 'Feb–Apr 2026',
        description: 'EMFACS-based behavioral coding and data preparation for emotion regulation research.',
        detail: 'Elaena Khan’s senior research · Faculty supervisor: Heather Hoffmann',
      },
      {
        title: 'Independent Reproducibility Audit',
        metadata: '2026',
        description: 'AI-assisted reproduction and sensitivity analysis of multilayer social network models.',
        detail: 'Hwang et al. (2026)',
      },
    ],
  },
  {
    title: 'Additional Research & Methods Training',
    entries: [
      {
        title: 'Course Ethnographic Research',
        metadata: 'Winter 2026',
        description: 'Naturalistic observation, fieldnotes, and analysis of public social spaces.',
      },
      {
        title: 'Course Research Paper — Psychology',
        metadata: 'Spring 2025',
        description: 'Hypothetical factorial experimental design and statistical training in SPSS.',
      },
    ],
  },
  {
    title: 'Professional Experience',
    entries: [
      { title: 'ITS Student Helpdesk', metadata: 'Knox College · 2026–Present' },
      { title: 'Software Engineer / Automation Developer', metadata: 'Coaktiva S.A. · 2023; 2025–2026' },
      { title: 'Software Engineering Intern', metadata: 'StreetStashed · Jan–Mar 2026' },
      { title: 'Full-Stack Developer (contract)', metadata: 'CIMAX · 2023' },
    ],
  },
  {
    title: 'Methods & Technical Skills',
    entries: [
      { title: 'Research Methods', description: 'Literature review, hypothesis development, factorial experimental design, construct operationalization, Qualtrics, IRB materials, behavioral coding, data preparation, ethnographic observation.' },
      { title: 'Computing', description: 'R, SPSS, Python, TypeScript, Rust, SQL, PostgreSQL, MongoDB, Git, Docker.' },
    ],
  },
  {
    title: 'Honors',
    entries: [
      { title: 'Dean’s List', metadata: 'Winter 2024, Winter 2026, Spring 2026, Fall 2026' },
      { title: 'Best Data Insight — HackAugie', metadata: 'Team award · 2026' },
    ],
  },
  {
    title: 'Leadership & Service',
    entries: [
      { title: 'Participant Experience Lead — Knox College Hackathon 2027', metadata: '2026–Present' },
      { title: 'Vice President — Computer Science Club', metadata: '2024–2026' },
      { title: 'New Student Orientation Leader & International Orientation Volunteer', metadata: '2024–2025' },
    ],
  },
];

export const resumeContent = {
  eyebrow: '[RESUME]',
  title: identity.name,
  subtitle: identity.primaryIdentity + ' · Psychology & Computer Science',
  paragraphs: [identity.primaryIdentity + ' · ' + identity.descriptor],
  sections,
  languages: ['Spanish — Native', 'English — Fluent'],
} as const;

export const privacyContent = {
  eyebrow: '[PUBLIC_DATA_DISCLOSURE]',
  title: 'Privacy',
  paragraphs: [
    "This portfolio displays the owner's current or recently played Spotify content: track or episode title, artist or publisher, album or show, cover art, playback status, progress, and a Spotify link. The server caches this display data for about 30 seconds.",
    'Visitors do not connect a Spotify account, and this site does not use Spotify to identify or track visitors. Spotify credentials remain server-side.',
    'GitHub profile statistics are public data cached for up to six hours.',
    "The location box uses Vercel's coarse IP-derived geo headers only after the configured administrator is authorized. It stores the latest city, region or country, timezone, and approximate latitude and longitude rounded to one decimal; it does not store an IP address or location history.",
    'The server sends only those rounded administrator coordinates to MET Norway for current weather, caches the result, and never geolocates portfolio visitors.',
  ],
} as const;

export const creditsContent = {
  eyebrow: '[CREDITS]',
  title: 'Credits',
  paragraphs: [
    'Icons by Pxlkit, used and adapted under the Pxlkit Asset License.',
    'Weather data from MET Norway, used under the Norwegian Licence for Open Government Data 2.0 and Creative Commons Attribution 4.0 International.',
  ],
} as const;
