// src/shared/data/projects.ts
import { I18N } from '@shared/scripts/utils/i18n_keys';
import type { TagKey, SectionId } from '@shared/data/tags';
import type { TechKey } from '@shared/data/tech_stack';
import { getCurrentLang } from '../scripts/navbar/translations';
import { url } from 'astro:schema';

// ========================================================================
//  +  DEFAULT VALUES
// ========================================================================
const imageDefault: ImagesProject = {
  href: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
  altText: 'Default Project Image',
  isMobile: false
};

const univExt: ExternalLink = {
  href: 'https://www.frc.utn.edu.ar', newTab: true, icon: 'ri:school-fill',
  i18n: I18N.projects.links.university.label,
  altText: I18N.projects.links.university.altText,
};
const githubExt: ExternalLink = {
  href: '', newTab: true, icon: 'ri:github-line',
  i18n: I18N.projects.links.github.label,
  altText: I18N.projects.links.github.altText,
};
const youtubeExt: ExternalLink = {
  href: 'https://www.youtube.com/@lucas_backend13', newTab: true, icon: 'ri:youtube-fill',
  i18n: I18N.projects.links.youtube.label,
  altText: I18N.projects.links.youtube.altText,
};

const demoExt: ExternalLink = {  
  href: '', newTab: true, icon: 'ri:live-fill',
  i18n: I18N.projects.links.demo.label,
  altText: I18N.projects.links.demo.altText, 
};

// ========================================================================
//  +  INTERFACES
// ========================================================================

/** External link (repo, live demo, etc.). */
export interface ExternalLink {
  /** i18n key for the visible label. */
  i18n: string;               //! I18N
  href: string;
  icon: string;
  /** i18n key for the alt text. */
  altText?: string;           //! I18N
  /** Open in a new tab? */
  newTab: boolean;
}

export interface ImagesProject {
  href: string;
  /** i18n key for the alt text. */
  altText?: string;           //! I18N

  isMobile: boolean;
}

/** Single entry inside the timeline. */
export interface TimelineEntry {
  /** Display order (lower = first). */
  order: number | null;
  /** Iconify icon name. */
  icon: string;
  /**
   * i18n key for the description. Can be a single key or an array of keys
   * (each one a paragraph).
   */
  summary?: string | string[]; //! I18N
}

/** Single entry inside the project detail. */
export interface ProjectEntry {
  /** Display order (lower = first). */
  order: number | null;
  /**
   * i18n key for the short summary. Can be a single key or an array of keys.
   */
  summary?: string | string[]; //! I18N
  /**
   * i18n key for the long description. Can be a single key or an array of keys.
   */
  description?: string | string[]; //! I18N
}

interface ProjectDate {
  /** ISO 8601 date: 'YYYY-MM-DD' or 'YYYY-MM' or 'YYYY'. */
  start: string;
  /** ISO date, or null if ongoing. */
  end: string | null;
}

/** A project entry. */
export interface Project {
  /** i18n key for the title. */
  title: string;              //! I18N
  titleFull: string;              //! I18N
  milestone?: string | null;     //! I18N

  isMain: boolean;

  /** Date range. */
  date: ProjectDate;

  /** Tech ids — resolved via `getTechs()` when rendering. */
  coreTechs: TechKey[];

  extraTechs: TechKey[] | null;

  /** Extra techs shown only on the detail page. */
  otherTechs: TechKey[] | null;

  /** External links (repo, live, etc.). */
  links: ExternalLink[];

  /** Timeline entry (single milestone) or null. */
  timeline?: TimelineEntry | null;

  /** Project detail entry or null. */
  project?: ProjectEntry | null;

  /** Astro page path for the project detail, if any. */
  slug?: string | null;

  /** External image URLs. */
  images: ImagesProject[];

  /** Tags for filtering. */
  tags: TagKey[] | null;

  sections: SectionId[];
}

/*
export const PROJECT_KEYS = [
  'mara_sem',
  'ecommerce_net',
  'fleet_optimizer',
  'dds_tutor',
  'portfolio',
  'ecommerce_dj',
  'backend_tp',
  'no_country',
  'py_tutor',
  'university',
  'pawn_cs',
] as const;
*/

// ========================================================================
//  +  PROJECTS
// ========================================================================
export const PROJECTS = {


  //! =================== PROJECT 
  ecommerce_net: {
    title: I18N.projects.ecommerce_net.title,
    titleFull: I18N.projects.ecommerce_net.titleFull,
    date: { start: '2026-07', end: null },
    isMain: true,
    tags: ['Monolith Modular', 'ONION', 'Full-Stack', 'Web App', 'In Progress', 'Solo'],
    coreTechs: [
      'csharp', 'dotnet', 'efCore', 'typescript', 'react', 'tailwind',
      'nginx', 'postgresql', 'redis', 'docker', 'jwt', 'mercadoPago'
    ],
    extraTechs: [
      'dockerCompose', 'vite', 
    ],
    otherTechs: [
      'sqlite', 'js', 'ts', 'javascript', 'html5', 'css3',  
      'deepseek', 'git', 'github', 'postman', 'bruno', 'bash', 'dbeaver', 'ngrok'
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/ecommerce-engine' },
      { ...demoExt, href: 'https://ecommerce-engine-peach.vercel.app' },
    ],
    timeline: {
      order: 18,
      icon: 'ri:shopping-bag-line',
      summary: I18N.projects.ecommerce_net.timeline.summary,
    },
    project: {
      order: 18,
      summary: I18N.projects.ecommerce_net.project.summary,
      description: I18N.projects.ecommerce_net.project.description,
    },
    images: [
      { href: 'https://i.pinimg.com/736x/4c/38/39/4c383938318fb413da60541d11891c33.jpg', altText: 'Pre Payment Capture', isMobile: true },
      { href: 'https://i.pinimg.com/736x/25/4e/c7/254ec733ce411d127396df0c2e28e5e7.jpg', altText: 'Products List Capture', isMobile: true },
      { href: 'https://i.pinimg.com/736x/52/52/2b/52522b46301db01ee16732e7fc9e830e.jpg', altText: 'Product Detail Capture', isMobile: true },
    ], 
    slug: 'ecommerce-engine',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.ecommerce_net.milestone
  },

  //! =================== PROJECT
  fleet_optimizer: {
    title: I18N.projects.fleet_optimizer.title,
    titleFull: I18N.projects.fleet_optimizer.titleFull,
    date: { start: '2025-06', end: '2026-06' },
    isMain: true,
    tags: ['Microservices', 'Layered', 'Full-Stack', 'Web App', 'In Progress', 'Solo'],
    coreTechs: [
      'java', 'springboot', 'junit', 'typescript', 'react', 'tailwind',
      'nginx', 'postgresql', 'docker', 'jwt', 'oauth', 'googleMaps'
    ],
    extraTechs: [
      'springCloud', 'dockerCompose', 'swagger', 'ghActions'
    ],
    otherTechs: [
      'springSecurity', 'hibernate', 'h2', 'vite', 'ts', 'javascript', 'html5', 'css3',  
      'deepseek', 'git', 'github', 'postman', 'bruno', 'bash', 'keycloack', 'dbeaver', 'ngrok'
    ],
    links: [
      { ...githubExt, href: 'https://github.com/lucascallamullo/fleet-optimizer' },
    ],
    timeline: {
      order: 20,
      icon: 'ri:git-merge-line',
      summary: I18N.projects.fleet_optimizer.timeline.summary,
    },
    project: {
      order: 19,
      summary: I18N.projects.fleet_optimizer.project.summary,
      description: I18N.projects.fleet_optimizer.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'fleet-optimizer',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.fleet_optimizer.milestone
  },

  //! =================== PROJECT 
  mara_sem: {
    title: I18N.projects.mara_sem.title,
    titleFull: I18N.projects.mara_sem.titleFull,
    date: { start: '2026-08', end: null },
    isMain: true,
    tags: ['Monolith Modular', 'Layered', 'Full-Stack', 'Mobile App', 'In Progress', 'Team'],
    coreTechs: [
      'java', 'springboot', 'junit', 'postgresql', 
      'typescript', 'reactNative', 'expo', 'androidIDE',
      'nginx', 'docker', 'googleMaps', 'jwt', 
    ],
    extraTechs: [
      'springCloud', 'dockerCompose', 'nativeWind', 'tailwind', 'vite',
    ],
    otherTechs: [
      'springSecurity', 'hibernate', 'h2', 'js', 'ts', 'react', 'javascript', 'html5', 'css3',  
      'deepseek', 'git', 'github', 'postman', 'bruno', 'bash', 'swagger', 'dbeaver', 'ngrok'
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/react-native-compiler-apk' },
    ],
    timeline: {
      order: 19,
      icon: 'ri:android-fill',
      summary: I18N.projects.mara_sem.timeline.summary,
    },
    project: {
      order: 20,
      summary: I18N.projects.mara_sem.project.summary,
      description: I18N.projects.mara_sem.project.description,
    },
    images: [ 
      // { ...imageDefault },
      { href: 'https://i.pinimg.com/736x/55/cd/df/55cddfa1648fc559138a332679e194da.jpg', altText: 'Shared Link Cap', isMobile: true },
      { href: 'https://i.pinimg.com/736x/af/b5/86/afb586e8ec3dc6ec7069670d594a4f59.jpg', altText: 'New Record Cap', isMobile: true },
      { href: 'https://i.pinimg.com/736x/14/0f/02/140f02461d0a0a3fc50c95a690e683ce.jpg', altText: 'Home Capture', isMobile: true },
      { href: 'https://i.pinimg.com/736x/ad/ad/4c/adad4c0821bc999dc01808c4bb312df8.jpg', altText: 'Pre Chat Capture', isMobile: true },
      { href: 'https://i.pinimg.com/736x/13/52/aa/1352aaabd42255f30d7e67ee729880e8.jpg', altText: 'Calculator Capture', isMobile: true },
    ],
    slug: 'react-native-compiler-apk',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.mara_sem.milestone
  },

  //! =================== PROJECT
  dds_tutor: {
    title: I18N.projects.dds_tutor.title,
    titleFull: I18N.projects.dds_tutor.titleFull,
    date: { start: '2026-03', end: '2026-06' },
    isMain: false,
    tags: ['Monolith Modular', 'Layered', 'Full-Stack', 'Web App', 'Completed', 'Solo', 'University'],
    coreTechs: [
      'typescript', 'javascript', 'vite', 'react', 'tailwind', 'postgresql', 'jwt'
    ],
    extraTechs: [
      'nodejs', 'express', 'sequelize', 'docker', 'html5', 'css3', 'jest', 'keycloack', 'nodejs'
    ],
    otherTechs: [
      'git', 'github', 'postman', 'vscode',
      'sqlite', 'ngrok', 'cursor', 'deepseek', 'openCode',
      'dbeaver', 'bash',  'ts', 'js', 'dockerCompose', 'nginx',
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/desarrollo-software-3k1' },
      { ...youtubeExt, href: 'https://www.youtube.com/watch?v=jWQxnE9pUiw&list=PLXN8Fu4EL1x9gvbNMOsEdly4CRy4PdB8y' },
    ],
    timeline: {
      order: 38,
      icon: 'ri:youtube-line',
      summary: I18N.projects.dds_tutor.timeline.summary,
    },
    project: {
      order: 38,
      summary: I18N.projects.dds_tutor.project.summary,
      description: I18N.projects.dds_tutor.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'desarrollo-software-3k1',
    sections: ['links', 'stack', 'gallery', 'history', 'next'],
    milestone: I18N.projects.dds_tutor.milestone
  },

  //! =================== PROJECT
  portfolio: {
    title: I18N.projects.portfolio.title,
    titleFull: I18N.projects.portfolio.titleFull,
    date: { start: '2025-12', end: '2026-02' },
    isMain: false,
    tags: ['Front-end', 'Completed', 'Solo', 'Web App', 'Personal'],
    coreTechs: [
      'astro', 'typescript', 'tailwind', 'ghActions', 'ghPages'
    ],
    extraTechs: [
      'git', 'vite', 'javascript', 'html5', 'css3', 'nodejs'
    ],
    otherTechs: [
      'github', 'vscode', 'deepseek'
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/LucasCallamullo.github.io' },
    ],
    timeline: {
      order: 42,
      icon: 'thesvg-color:portfolio',
      summary: I18N.projects.portfolio.timeline.summary,
    },
    project: {
      order: 29,
      summary: I18N.projects.portfolio.project.summary,
      description: I18N.projects.portfolio.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'LucasCallamullo.github.io',
    sections: ['links', 'stack', 'gallery', 'history', 'next'],
    milestone: I18N.projects.portfolio.milestone
  },

  //! =================== PROJECT
  ecommerce_dj: {
    title: I18N.projects.ecommerce_dj.title,
    titleFull: I18N.projects.ecommerce_dj.titleFull,
    date: { start: '2024-06', end: '2025-12' },
    isMain: true,
    tags: ['Monolith Modular', 'Layered', 'Full-Stack', 'Completed', 'Web App', 'Solo', 'Personal'],
    coreTechs: [
      'python', 'django', 'pytest', 'javascript', 'tailwind',
      'postgresql', 'redis', 'docker', 'mercadoPago', 'nginx',
    ],
    extraTechs: [
      'drf', 'djTemplates', 'dockerCompose', 'swagger', 'gunicorn',
    ],
    otherTechs: [
      'html5', 'css3', 'git', 'github', 'postman', 'bruno', 'deepseek',
      'sqlite', 'ngrok', 'dbeaver', 'bash', 'js', 'railway',
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/E-commerce-Public-Demo' },
    ],
    timeline: {
      order: 45,
      icon: 'ri:code-s-slash-line',
      summary: I18N.projects.ecommerce_dj.timeline.summary,
    },
    project: {
      order: 30,
      summary: I18N.projects.ecommerce_dj.project.summary,
      description: I18N.projects.ecommerce_dj.project.description,
    },
    images: [
      { href: 'https://i.pinimg.com/736x/df/f1/f8/dff1f8169f95aba5cc98df36bb03e282.jpg', altText: 'Project Capture Dashboard 2', isMobile: false },
      { href: 'https://i.pinimg.com/736x/15/b6/ee/15b6ee2a7eaa9a62bcef358c71f9b438.jpg', altText: 'Project Capture Ecommerce', isMobile: false },
      { href: 'https://i.pinimg.com/736x/74/19/67/741967d48eb95c459cc877dcf539d82a.jpg', altText: 'Project Capture Ecommerce 2', isMobile: false },
      { href: 'https://i.pinimg.com/736x/c0/dc/d8/c0dcd87c393ac39956af3fda282f7daa.jpg', altText: 'Project Capture Dashboard', isMobile: false },
      { href: 'https://i.pinimg.com/736x/d3/80/65/d3806574c717f21596bad6d4402a5587.jpg', altText: 'Project Capture Dashboard 3', isMobile: false },
    ],
    slug: 'E-commerce-Public-Demo',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.ecommerce_dj.milestone
  },

  //! =================== PROJECT
  backend_tp: {
    title: I18N.projects.backend_tp.title,
    titleFull: I18N.projects.backend_tp.titleFull,
    date: { start: '2025-07', end: '2025-10' },
    isMain: false,
    tags: ['Back-end', 'Microservices', 'Layered', 'API', 'University', 'Team', 'Completed'],
    coreTechs: [
      'java', 'springboot', 'postgresql', 'docker', 'junit',  'jwt', 'keycloack', 'googleMaps'
    ],
    extraTechs: [
      'springCloud', 'springSecurity', 'h2', 'dockerCompose', 'swagger',
    ],
    otherTechs: [
      'hibernate', 'git', 'github', 'deepseek', 'postman', 'bruno', 'bash', 'dbeaver',
    ],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/java-microservices-backend' },
    ],
    timeline: {
      order: 47,
      icon: 'ri:git-merge-line',
      summary: I18N.projects.backend_tp.timeline.summary,
    },
    project: {
      order: 47,
      summary: I18N.projects.backend_tp.project.summary,
      description: I18N.projects.backend_tp.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'java-microservices-backend',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.backend_tp.milestone
  },

  //! =================== PROJECT
  no_country: {
    title: I18N.projects.no_country.title,
    titleFull: I18N.projects.no_country.titleFull,
    date: { start: '2024-07', end: '2024-08' },
    isMain: false,
    tags: ['Full-Stack', 'Monolith Modular', 'Layered', 'Archived', 'Team', 'Web App', 'NoCountry'],
    coreTechs: [
      'python', 'django', 'javascript', 'tailwind', 'railway', 'postgresql'
    ],
    extraTechs: [
      'git', 'gunicorn', 'drf', 'djTemplates',
    ],
    otherTechs: [
      'vscode', 'github', 'html5', 'css3', 'deepseek', 'dbeaver', 'postman', 'sqlite',
    ],
    links: [
      { ...githubExt, href: 'https://github.com/No-Country-simulation/Antojitos_Ecommerce' },
    ],
    timeline: {
      order: 50,
      icon: 'ri:group-line',
      summary: I18N.projects.no_country.timeline.summary,
    },
    project: {
      order: 50,
      summary: I18N.projects.no_country.project.summary,
      description: I18N.projects.no_country.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'Antojitos_Ecommerce',
    sections: ['links', 'stack', 'gallery', 'history', 'c4', 'der', 'next'],
    milestone: I18N.projects.no_country.milestone
  },

  //! =================== PROJECT
  py_tutor: {
    title: I18N.projects.py_tutor.title,
    titleFull: I18N.projects.py_tutor.titleFull,
    date: { start: '2023-10', end: '2026-02' },
    isMain: false,
    tags: ['Completed', 'Team', 'Tutorial', 'University'],
    coreTechs: ['python', 'java', 'springboot', 'docker', ],
    extraTechs: ['bash', 'git', 'springSecurity', 'springCloud', ],
    otherTechs: ['vscode', 'github', 'dockerCompose', 'dbeaver', 'junit'],
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/Tutoring-Algorithms-Data-Structures' },
      { ...youtubeExt },
    ],
    timeline: {
      order: 51,
      icon: 'ri:macbook-line',
      summary: I18N.projects.py_tutor.timeline.summary,
    },
    project: {
      order: 51,
      summary: I18N.projects.py_tutor.project.summary,
      description: I18N.projects.py_tutor.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'Tutoring-Algorithms-Data-Structures',
    sections: ['links', 'stack', 'gallery', 'history', 'next'],
    milestone: I18N.projects.py_tutor.milestone
  },

  //! =================== PROJECT
  university: {
    title: I18N.projects.university.title,
    titleFull: I18N.projects.university.titleFull,
    date: { start: '2023-03', end: null },
    isMain: false,
    tags: ['Microservices', 'Monolith Modular', 'Full-Stack', 'University'],
    coreTechs: ['python', 'java', 'springboot', 'react', 'docker', 'bash', 'linux'],
    extraTechs: [
      'nodejs', 'express', 'sequelize', 'javascript', 'html5', 'css3', 
      'sqlServer', 'jwt', 'git', 'js'
    ],
    otherTechs: null,
    links: [{ ...univExt }],
    timeline: {
      order: 52,
      icon: 'ri:graduation-cap-fill',
      summary: I18N.projects.university.timeline.summary,
    },
    project: null,
    images: [{ ...imageDefault }],
    slug: 'university',
    sections: ['links', 'stack', 'gallery', 'history', 'next'],
    milestone: I18N.projects.university.milestone
  },

  //! =================== PROJECT
  pawn_cs: {
    title: I18N.projects.pawn_cs.title,
    titleFull: I18N.projects.pawn_cs.titleFull,
    date: { start: '2021-03', end: '2022-12' },
    isMain: false,
    tags: ['Game Mod', 'Completed'],
    coreTechs: ['pawn', 'counterStrike', 'git'],
    extraTechs: ['github'],
    otherTechs: null,
    links: [
      { ...githubExt, href: 'https://github.com/LucasCallamullo/pawn-project-mod-cs-game' },
    ],
    timeline: {
      order: 55,
      icon: 'thesvg-color:counter-strike',
      summary: I18N.projects.pawn_cs.timeline.summary,
    },
    project: {
      order: 55,
      summary: I18N.projects.pawn_cs.project.summary,
      description: I18N.projects.pawn_cs.project.description,
    },
    images: [{ ...imageDefault }],
    slug: 'pawn-project-mod-cs-game',
    sections: ['links', 'stack', 'gallery', 'history', 'next'],
    milestone: I18N.projects.pawn_cs.milestone
  },
} as const satisfies Record<string, Project>;

export type KeyProject = keyof typeof PROJECTS;




// ========================================================================
//  +  HELPERS
// ========================================================================

export const getProjectHref = (slug: string) => `/projects/${slug}`;

/**
 * Convert a project date to a comparable number.
 * Uses `start` as the sort key.
 */
export function dateToNumber(date: { start: string }): number {
  return new Date(date.start).getTime();
}

/**
 * Format a project date range into a human-readable label.
 * Falls back to "Ongoing" / "En progreso" when `end` is null.
 */
export function formatDateRange(
  date: ProjectDate
): string {
  const lang = getCurrentLang();

  const fmt = new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
  });

  const parseYearMonth = (value: string): Date => {
    const [year, month] = value.split('-').map(Number);
    return new Date(year, month - 1, 1);
  };

  const start = fmt.format(parseYearMonth(date.start));

  const end = date.end
    ? fmt.format(parseYearMonth(date.end))
    : lang === 'es'
      ? 'En progreso'
      : 'Ongoing';

  return `${start} – ${end}`;
}


type OrderBy = 'asc' | 'desc';

interface TimelineQueryOptions {
  /** Only include projects that have a timeline entry. Default: true. */
  hasTimeline?: boolean;
  /** Sort direction for the chosen key. Default: 'asc'. */
  orderBy?: OrderBy;
}

/**
 * Get all projects, optionally filtered by timeline presence, sorted by
 * `timeline.order` or by start date.
 *
 * @param options.hasTimeline - If true, exclude projects without a timeline.
 *                              If false, include all projects. Default: true.
 * @param options.orderBy     - Sort direction. Default: 'asc'.
 * @param options.sortBy      - 'timeline' sorts by timeline.order;
 *                              'date' sorts by project start date. Default: 'timeline'.
 */
export function getProjects(options: TimelineQueryOptions & { sortBy?: 'timeline' | 'date' } = {}) {
  const {
    hasTimeline = true,
    orderBy = 'asc',
    sortBy = 'timeline',
  } = options;

  const entries = Object.entries(PROJECTS).map(([id, project]) => ({ id, ...project }));

  const filtered = hasTimeline
    ? entries.filter(
        (p): p is typeof p & { timeline: TimelineEntry } =>
          p.timeline !== null && p.timeline !== undefined
      )
    : entries;

  const dir = orderBy === 'asc' ? 1 : -1;

  if (sortBy === 'date') {
    return filtered.sort(
      (a, b) => dir * (new Date(a.date.start).getTime() - new Date(b.date.start).getTime())
    );
  }

  // Sort by timeline.order. Projects without an order go last regardless of direction.
  return filtered.sort((a, b) => {
    const aOrder = a.timeline?.order ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.timeline?.order ?? Number.MAX_SAFE_INTEGER;
    return dir * (aOrder - bOrder);
  });
}






/**
 * Returns true if the given project uses the tech in any of its
 * three tech lists (coreTechs, extraTechs, otherTechs).
 */
function projectUsesTech(project: Project, tech: TechKey): boolean {
  return (
    project.coreTechs.includes(tech) ||
    (project.extraTechs?.includes(tech) ?? false) ||
    (project.otherTechs?.includes(tech) ?? false)
  );
}

/**
 * Filter PROJECTS to those that use the given tech.
 * Returns an array of [slug, project] pairs.
 */
export function getProjectsByTech(tech: TechKey): Project[] {
  return Object.values(PROJECTS).filter(p => projectUsesTech(p, tech));
}



export function getProjectsBySlugs(slugs: string[]): Project[] {
  return Object.values(PROJECTS)
    .filter(p => slugs.includes(p.slug))
    .sort((a, b) => (a.project?.order ?? 0) - (b.project?.order ?? 0));
}




interface ProjectQueryOptions {
  /** Filter by isMain. undefined = all. */
  isMain?: boolean;
  /** Filter by tag key. */
  tag?: TagKey;
  /** Filter by tech key (must be in `techs`). */
  tech?: TechKey;
  /** Sort order. Default: 'date-desc'. */
  sortBy?: 'date-asc' | 'date-desc' | 'order';
}

export function getProjectsForPage(options: ProjectQueryOptions = {}) {
  const { isMain, tag, tech, sortBy = 'date-desc' } = options;

  let entries = Object.entries(PROJECTS).map(([id, project]) => ({ id, ...project }));

  if (isMain !== undefined) {
    entries = entries.filter((p) => p.isMain === isMain);
  }
  if (tag) {
    entries = entries.filter((p) => hasValue(p.tags, tag));
  }
  if (tech) {
    entries = entries.filter((p) => {
      const allTechs = [
        ...p.coreTechs,
        ...(p.extraTechs ?? []),
        ...(p.otherTechs ?? []),
      ];
      return hasValue(allTechs, tech);
    });
  }

  switch (sortBy) {
    case 'date-asc':
      entries.sort((a, b) => new Date(a.date.start).getTime() - new Date(b.date.start).getTime());
      break;
    case 'date-desc':
      entries.sort((a, b) => new Date(b.date.start).getTime() - new Date(a.date.start).getTime());
      break;
    case 'order':
      entries.sort((a, b) => (a.project?.order ?? 0) - (b.project?.order ?? 0));
      break;
  }

  return entries;
}

/**
 * Check if a value is in an array, with proper type narrowing.
 * Works with readonly arrays of literals.
 */
function hasValue<T>(arr: readonly T[] | null | undefined, value: T): boolean {
  return arr?.some((item) => item === value) ?? false;
}
