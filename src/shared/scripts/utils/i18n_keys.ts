// src/shared/scripts/utils/i18n-keys.ts

/**
 * Centralized i18n keys.
 *
 * Use these constants instead of hardcoding strings in components:
 *
 *   <span data-i18n={I18N.nav.home}>Home</span>
 *   <button data-i18n={I18N.nav.mobile.themeLabel}>Select Theme:</button>
 *
 * The value must match a key in `lang/en.json` and `lang/es.json`.
 *
 * @example
 *   import { I18N } from '@shared/scripts/utils/i18n_keys';
 *
 *   <a data-i18n={I18N.nav.about} href="/about">About</a>
 */
export const I18N = {
  nav: {
    home: 'nav.home',
    about: 'nav.about',
    skills: 'nav.skills',
    projects: 'nav.projects',
    contact: 'nav.contact',

    languageEN: 'nav.languageEN',
    languageES: 'nav.languageES',

    mobile: {
      themeLabel: 'nav.mobile.themeLabel',
      langLabel: 'nav.mobile.langLabel',
      langES: 'nav.mobile.langES',
      langEN: 'nav.mobile.langEN',
    },
  },

  links: {
    github: 'links.github',
    other_github: 'links.other_github',
    linkedin: 'links.linkedin',
    other_linkedin: 'links.other_linkedin',
    email: 'links.email',
    other_email: 'links.other_email',
    
    cv_contact: {
      cv: 'links.cv_contact.cv',
      other_cv: 'links.cv_contact.other_cv',
      href: 'links.cv_contact.href',
    },

    utn: 'links.utn',
    cv: {
      href: 'links.cv.href',    
      altText: 'links.cv.altText',
    },
  },

  footer: {
    downloadLabel: 'footer.downloadLabel',
    title: 'footer.title',
    resume: 'footer.resume',
    build: 'footer.build',
  },

  page404: {
    title: 'page404.title',
    btn: 'page404.btn',
  },

  home: {
    title: 'home.title',    // My Name
    subtitle: 'home.subtitle',
    spanOne: 'home.spanOne',
    spanTwo: 'home.spanTwo',
    btn: {
      projects: 'home.btn.projects',
      contact: 'home.btn.contact',
      downloadCv: 'home.btn.downloadCv',
    },
    about: {
      about_txt: 'home.about.about_txt',
      about_p1_1: 'home.about.about_p1_1',
      about_p1_2: 'home.about.about_p1_2',
      about_p1_3: 'home.about.about_p1_3',
      about_p2_1: 'home.about.about_p2_1',
      about_p2_2: 'home.about.about_p2_2',
      about_p2_3: 'home.about.about_p2_3',
      about_p3_1: 'home.about.about_p3_1',
    },
    skills: {
      title: 'home.skills.title',
      subtitle: 'home.skills.subtitle',
      btn: 'home.skills.btn',
    },
    contact: {
      title: 'home.contact.title',
      span1: 'home.contact.span1',
      span2: 'home.contact.span2',
      btn: 'home.contact.btn',
    },
  },

  about: {
    title: 'about.title',
    subtitle: 'about.subtitle',
    bio: {
      p1: 'about.bio.p1',
      p2: 'about.bio.p2',
      p3: 'about.bio.p3',
      p4: 'about.bio.p4',
      p5: 'about.bio.p5',
      p6: 'about.bio.p6',
    },
    stats: {
      title: 'about.stats.title',
      projectLabel: 'about.stats.projectLabel',
      projectTotal: 'about.stats.projectTotal',
      currentLabel: 'about.stats.currentLabel',
      currentTotal: 'about.stats.currentTotal',
      universityLabel: 'about.stats.universityLabel',
      residenceLabel: 'about.stats.residenceLabel',
    },
    timeline: {
      title: 'about.timeline.title',
      subtitle: 'about.timeline.subtitle',
    },

    milestone: {
      title: 'about.milestone.title',
      subtitle: 'about.milestone.subtitle',
      stepSpan: 'about.milestone.stepSpan',
    }
  },

  skills: {
    title: 'skills.title',
    subtitle: 'skills.subtitle',

    languages: 'skills.languages',
    backend: 'skills.backend',
    frontend: 'skills.frontend',
    mobile: 'skills.mobile',
    auth: 'skills.auth',
    databases: 'skills.databases',
    devops: 'skills.devops',
    tools: 'skills.tools',
    testing: 'skills.testing',
    api: 'skills.api',
    ai: 'skills.ai',
    games: 'skills.games',

    main: {
      subtitle: 'skills.main.subtitle',
    },
    carousel: {
      title: 'skills.carousel.title',
      subtitle: 'skills.carousel.subtitle',
    },
    all: {
      title: 'skills.all.title',
      subtitle: 'skills.all.subtitle',
    },
  },

  projectsPage: {
    title: 'projectsPage.title',
    subtitle: 'projectsPage.subtitle',
    modalTitle: 'projectsPage.modalTitle',

    // donut graph
    donutSkillsSubtitle: 'projectsPage.donutSkillsSubtitle',

    projects: {
      title: 'projectsPage.projects.title',
      subtitle: 'projectsPage.projects.subtitle',
      details: 'projectsPage.projects.details',
    },
    touch: {
      title: 'projectsPage.touch.title',
      p1: 'projectsPage.touch.p1',
      p2: 'projectsPage.touch.p2',
      btn: 'projectsPage.touch.btn',
    }
  },

  // Projects Slug stuff, Sections, tags, etc
  projectsSlug: {
    indice: 'projectsSlug.indice',
    tagsTitle: 'projectsSlug.tagsTitle',
    stackSub: 'projectsSlug.stackSub',
    graph: 'projectsSlug.graph',

    der: {
      p1: 'projectsSlug.der.p1',
      p2: 'projectsSlug.der.p2',
      p3: 'projectsSlug.der.p3',
    },

    sections: {
      links:   'projectsSlug.sections.links',
      stack:   'projectsSlug.sections.stack',
      gallery: 'projectsSlug.sections.gallery',
      history: 'projectsSlug.sections.history',
      c4:      'projectsSlug.sections.c4',
      der:     'projectsSlug.sections.der',
      flow:    'projectsSlug.sections.flow',
      next:    'projectsSlug.sections.next',
    },
  },

  tags: {
    // ── Categories ──────────────────────────────────────
    category: {
      architecture: 'tags.category.architecture',
      structure:    'tags.category.structure',
      scope:        'tags.category.scope',
      context:      'tags.category.context',
      type:         'tags.category.type',
      status:       'tags.category.status',
      team:         'tags.category.team',
    },

    // ── Tag labels ──────────────────────────────────────
    microservices:   'tags.microservices',
    monolithModular: 'tags.monolithModular',

    layered: 'tags.layered',
    onion:   'tags.onion',

    fullStack: 'tags.fullStack',
    backend:   'tags.backend',
    frontend:  'tags.frontend',

    university: 'tags.university',
    personal:   'tags.personal',
    freelance:  'tags.freelance',
    noCountry:  'tags.noCountry',
    course:     'tags.course',
    tutorial:   'tags.tutorial',

    webApp:    'tags.webApp',
    mobileApp: 'tags.mobileApp',
    api:       'tags.api',
    cli:       'tags.cli',
    gameMod:   'tags.gameMod',

    completed:  'tags.completed',
    inProgress: 'tags.inProgress',
    archived:   'tags.archived',

    solo:        'tags.solo',
    team:        'tags.team',
    lead:        'tags.lead',
    pair:        'tags.pair',
    contributor: 'tags.contributor',
  },




  contact: {
    title: 'contact.title',
    subtitle: 'contact.subtitle',

    form: {
      title: 'contact.form.title',
      name: 'contact.form.name',
      email: 'contact.form.email',
      message: 'contact.form.message',
      btn: 'contact.form.btn',
    },
    extra: {
      title: 'contact.extra.title',
      subtitle: 'contact.extra.subtitle',
      span1: 'contact.extra.span1',
      span2: 'contact.extra.span2',

      title2: 'contact.extra.title2',

      copy_email: 'contact.extra.copy_email',
    },

    end: {
      title: 'contact.end.title',
      span1: 'contact.end.span1',
      span2: 'contact.end.span2',
      span3: 'contact.end.span3',
    }
  },

  // ! PROJECTS KEYS TO ADD MORE 
  projects: {
    links: {
      youtube: {
        label: 'projects.links.youtube.label',
        altText: 'projects.links.youtube.altText',
      },
      github: {
        label: 'projects.links.github.label',
        altText: 'projects.links.github.altText',
      },
      university: {
        label: 'projects.links.university.label',
        altText: 'projects.links.university.altText',
      },
      demo: {
        label: 'projects.links.demo.label',
        altText: 'projects.links.demo.altText',
      },
    },

    ecommerce_net: {
      title: 'projects.ecommerce_net.title',
      titleFull: 'projects.ecommerce_net.titleFull',
      milestone: 'projects.ecommerce_net.milestone',
      timeline: {
        summary: 'projects.ecommerce_net.timeline.summary',
      },
      project: {
        summary: 'projects.ecommerce_net.project.summary',
        description: 'projects.ecommerce_net.project.description',
      },
    },

    mara_sem: {
      title: 'projects.mara_sem.title',
      titleFull: 'projects.mara_sem.titleFull',
      milestone: 'projects.mara_sem.milestone',
      timeline: {
        summary: 'projects.mara_sem.timeline.summary',
      },
      project: {
        summary: 'projects.mara_sem.project.summary',
        description: 'projects.mara_sem.project.description',
      },
    },

    fleet_optimizer: {
      title: 'projects.fleet_optimizer.title',
      titleFull: 'projects.fleet_optimizer.titleFull',
      milestone: 'projects.fleet_optimizer.milestone',
      timeline: {
        summary: 'projects.fleet_optimizer.timeline.summary',
      },
      project: {
        summary: 'projects.fleet_optimizer.project.summary',
        description: 'projects.fleet_optimizer.project.description',
      },
    },

    university: {
      title: 'projects.university.title',
      titleFull: 'projects.university.titleFull',
      milestone: 'projects.university.milestone',
      timeline: {
        summary: 'projects.university.timeline.summary',
      },
    },

    ecommerce_dj: {
      title: 'projects.ecommerce_dj.title',
      titleFull: 'projects.ecommerce_dj.titleFull',
      milestone: 'projects.ecommerce_dj.milestone',
      timeline: {
        summary: 'projects.ecommerce_dj.timeline.summary',
      },
      project: {
        summary: 'projects.ecommerce_dj.project.summary',
        description: 'projects.ecommerce_dj.project.description',
      },
    },

    portfolio: {
      title: 'projects.portfolio.title',
      titleFull: 'projects.portfolio.titleFull',
      milestone: 'projects.portfolio.milestone',
      timeline: {
        summary: 'projects.portfolio.timeline.summary',
      },
      project: {
        summary: 'projects.portfolio.project.summary',
        description: 'projects.portfolio.project.description',
      },
    },

    dds_tutor: {
      title: 'projects.dds_tutor.title',
      titleFull: 'projects.dds_tutor.titleFull',
      milestone: 'projects.dds_tutor.milestone',
      timeline: {
        summary: 'projects.dds_tutor.timeline.summary',
      },
      project: {
        summary: 'projects.dds_tutor.project.summary',
        description: 'projects.dds_tutor.project.description',
      },
    },

    backend_tp: {
      title: 'projects.backend_tp.title',
      titleFull: 'projects.backend_tp.titleFull',
      milestone: 'projects.backend_tp.milestone',
      timeline: {
        summary: 'projects.backend_tp.timeline.summary',
      },
      project: {
        summary: 'projects.backend_tp.project.summary',
        description: 'projects.backend_tp.project.description',
      },
    },

    py_tutor: {
      title: 'projects.py_tutor.title',
      titleFull: 'projects.py_tutor.titleFull',
      milestone: 'projects.py_tutor.milestone',
      timeline: {
        summary: 'projects.py_tutor.timeline.summary',
      },
      project: {
        summary: 'projects.py_tutor.project.summary',
        description: 'projects.py_tutor.project.description',
      },
    },

    no_country: {
      title: 'projects.no_country.title',
      titleFull: 'projects.no_country.titleFull',
      milestone: 'projects.no_country.milestone',
      timeline: {
        summary: 'projects.no_country.timeline.summary',
      },
      project: {
        summary: 'projects.no_country.project.summary',
        description: 'projects.no_country.project.description',
      },
    },

    pawn_cs: {
      title: 'projects.pawn_cs.title',
      titleFull: 'projects.pawn_cs.titleFull',
      milestone: 'projects.pawn_cs.milestone',
      timeline: {
        summary: 'projects.pawn_cs.timeline.summary',
      },
      project: {
        summary: 'projects.pawn_cs.project.summary',
        description: 'projects.pawn_cs.project.description',
      },
    },
  },


} as const;