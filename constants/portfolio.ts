export const PROFILE = {
  name: 'Siddh Kothari', monogram: 'SK', role: 'Systems Engineer & Project Coordinator | System Consultancy',
  specialty: 'Backend at the core.', location: 'Rajkot, Gujarat',
  photo: '', photoAlt: 'Portrait of Siddh Kothari',
  email: 'siddhkothari99@gmail.com', alternateEmail: 'kotharisiddh309@gmail.com', github: 'https://github.com/kothari-siddh', linkedin: 'https://www.linkedin.com/in/siddh-kothari-3b226222a', resume: '',
  intro: 'I’m Siddh Kothari, a Systems Engineer and Project Coordinator from Rajkot, Gujarat. My work brings together systems engineering, project coordination, and system consultancy.',
  biography: '[Share how you got into development, what drew you to backend engineering and AI, and the kind of work you want to do next.]',
};
export const HOBBIES = [
  { id: '01', title: '[Hobby or interest]', description: '[What you enjoy about it and how you spend time on it.]' },
  { id: '02', title: '[Hobby or interest]', description: '[An activity that helps you recharge or explore something new.]' },
  { id: '03', title: '[Hobby or interest]', description: '[Something you enjoy outside your professional work.]' },
];
export const NAVIGATION = [
  { label: 'About me', href: '/about' }, { label: 'Projects & Case Studies', href: '/projects' },
  { label: 'Certificates & Achievements', href: '/achievements' },
];
export const CATEGORIES = ['All work', 'Full-stack'];
export const PROJECTS = [
  {
    "slug": "wbca",
    "title": "WBCA",
    "summary": "A membership and event registration platform for Western BCA, connecting players, association staff, and tournament administration.",
    "role": "Full-stack Developer → Manager → Consultant",
    "technologies": [
      "React",
      "Redux",
      "NestJS",
      "TypeScript",
      "MySQL",
      "TypeORM",
      "Stripe",
      "Socket.IO"
    ],
    "overview": "Western BCA brings membership records, player eligibility, event registration, payments, and elections into a shared portal. Members can manage their profiles and registrations while staff administer events, entries, roles, and reports.",
    "challenge": "Registration connects several moving parts: player qualification, roster rules, division capacity, pricing windows, and payment confirmation. The application has to carry those details between the member experience and administrative workflows.",
    "contribution": "I started on WBCA as a full-stack developer, later became the manager, and now contribute in a consulting role. My involvement has evolved from development to management and ongoing consultancy.",
    "decisions": "A React portal connects to a NestJS API, with MySQL and TypeORM holding membership and registration data. The API owns eligibility and registration validation, while Stripe webhooks record successful payments and create registration entries.",
    "outcome": "The implemented platform includes membership approval, event and division setup, roster verification, cart and checkout flows, entry management, and election administration.",
    "journey": [
      {
        "phase": "01",
        "title": "Full-stack development",
        "detail": "My initial role on the project was full-stack developer."
      },
      {
        "phase": "02",
        "title": "Management",
        "detail": "My responsibilities later expanded into the manager role."
      },
      {
        "phase": "03",
        "title": "Consulting",
        "detail": "I now carry out consulting work for WBCA."
      }
    ],
    "number": "01",
    "category": "Full-stack",
    "status": "PROJECT CASE STUDY",
    "period": "",
    "team": "",
    "notice": "",
    "visualPlaceholder": "React · Redux · NestJS · TypeScript",
    "lessons": ""
  },
  {
    "slug": "drvn",
    "title": "DRVN",
    "summary": "An employee operations platform for driving-school tracking, scheduling, verification, and financial reconciliation.",
    "technologies": [
      "React",
      "Material UI",
      "NestJS",
      "TypeScript",
      "MySQL",
      "TypeORM",
      "Socket.IO"
    ],
    "overview": "DRVN provides staff with an operational workspace for customer tracking, driving-school products and classes, instructor schedules, cash records, and reconciliation.",
    "challenge": "Front-desk records, instructional scheduling, and bookkeeping rely on connected information. Staff also need different permissions for viewing annual records, handling sensitive fields, and making changes.",
    "decisions": "The React employee panel uses a NestJS API backed by MySQL. Tracking records connect to products, verification, and drive schedules. Permission checks are enforced in the API, and Pacific time anchors business-day reporting.",
    "outcome": "Implemented workflows include daily and annual tracking, website-entry promotion, spreadsheet import and export, drive scheduling, verification, petty cash, and financial reconciliation.",
    "number": "02",
    "category": "Full-stack",
    "status": "PROJECT CASE STUDY",
    "period": "",
    "team": "",
    "notice": "",
    "visualPlaceholder": "React · Material UI · NestJS · TypeScript",
    "lessons": "",
    "role": "Full-stack Developer",
    "contribution": "My role on DRVN was full-stack developer.",
    "journey": []
  },
  {
    "slug": "streamhub",
    "title": "StreamHub",
    "summary": "A streaming discovery platform with embedded viewers, branded client pages, and tools for managing channels and content.",
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Elasticsearch",
      "YouTube Data API",
      "AWS Cognito",
      "Socket.IO"
    ],
    "overview": "StreamHub brings live, upcoming, and recorded YouTube streams into embeddable pages. Viewers can browse content by venue, event, date, and other filters, while clients manage profiles, sponsors, and useful links.",
    "challenge": "The platform connects video discovery with configurable presentation across host websites. Viewer access, administrative controls, and client profile management each need their own application flows.",
    "decisions": "Separate React viewer, admin, and client applications connect to the main Express API. MongoDB stores domain records, Elasticsearch supports video search, YouTube provides stream metadata, and Cognito supports client authentication.",
    "outcome": "The implemented system includes stream search and filtering, configurable embedded pages, channel integration, sponsor content, client profile management, and updates over Socket.IO.",
    "number": "03",
    "category": "Full-stack",
    "status": "PROJECT CASE STUDY",
    "period": "",
    "team": "",
    "notice": "",
    "visualPlaceholder": "React · TypeScript · Node.js · Express",
    "lessons": "",
    "role": "Full-stack Developer",
    "contribution": "My role on StreamHub was full-stack developer.",
    "journey": []
  },
  {
    "slug": "wlcw",
    "title": "WLCW",
    "summary": "A tournament operations application covering player registration, payments, bracket formation, and match scoring.",
    "technologies": [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "NestJS",
      "MongoDB",
      "Mongoose",
      "Stripe"
    ],
    "overview": "WLCW supports tournament directors managing events, players, registrations, and brackets. Public registration and score-sheet pages connect participants to the tournament workflow.",
    "challenge": "Tournament operations link registration and payment status with participant selection, bracket formation, and match progression. Director workflows and public player-facing pages need to work together.",
    "decisions": "The React application uses Redux Toolkit and API services to connect to a NestJS backend. MongoDB stores tournament data; Stripe webhook handling records payments. Bracket and match services own team formation and score validation.",
    "outcome": "Implemented capabilities include event and tournament management, player registration, payment links, player import, bracket formation, match results, and score sheets.",
    "number": "04",
    "category": "Full-stack",
    "status": "PROJECT CASE STUDY",
    "period": "",
    "team": "",
    "notice": "",
    "visualPlaceholder": "React · TypeScript · Redux Toolkit · NestJS",
    "lessons": "",
    "role": "Full-stack Developer",
    "contribution": "My role on WLCW was full-stack developer.",
    "journey": []
  },
  {
    "slug": "juan-de-fuca",
    "title": "Juan de Fuca",
    "summary": "A tournament website for the Cup and Invitational, bringing event information, team rosters, schedules, and scores together.",
    "technologies": [
      "React",
      "Vite",
      "React Router",
      "Bootstrap",
      "Google Sheets",
      "Mailchimp"
    ],
    "overview": "The Juan de Fuca website presents cross-border pool events between Victoria and Port Angeles. Visitors can explore tournament details, teams, schedules, champions, media, and event-specific links.",
    "challenge": "Two events share a common website structure while retaining their own themes, content, schedules, and feature availability. Score information comes from an external spreadsheet.",
    "decisions": "A shared React event page is driven by event configuration and content modules. Google Sheets supplies scoreboard data, while external services handle newsletter subscriptions, streaming, and merchandise. This repository contains the website frontend, with no custom backend.",
    "outcome": "The site implements Cup and Invitational pages, event-specific themes, rosters, schedules and score displays, champions, and external newsletter and livestream connections.",
    "number": "05",
    "category": "Full-stack",
    "status": "PROJECT CASE STUDY",
    "period": "",
    "team": "",
    "notice": "",
    "visualPlaceholder": "React · Vite · React Router · Bootstrap",
    "lessons": "",
    "role": "Full-stack Developer",
    "contribution": "My role on Juan de Fuca was full-stack developer.",
    "journey": []
  }
];
export const SERVICES = [
  { number: '01', title: 'Backend engineering', description: 'The foundation behind the product. APIs, application logic, data flows, and integrations.', details: ['API & system design', 'Database & data workflows', 'Service integrations'], note: '[Add your backend stack and examples of systems you have built.]' },
  { number: '02', title: 'AI & full-stack development', description: 'Connecting intelligent features to useful, usable applications—from the interface to the underlying services.', details: ['AI-enabled applications', 'End-to-end web development', 'Workflow automation'], note: '[Add your AI experience, frameworks, and the solutions you can deliver.]' },
  { number: '03', title: 'Consulting & delivery', description: 'Helping shape the problem, assess technical options, and organize the path from an idea to a working product.', details: ['Technical discovery', 'Architecture & implementation planning', 'Project coordination'], note: '[Add your consulting scope, management responsibilities, and engagement options.]' },
];
export const COPY = {
  contact: 'Let’s talk', viewWork: 'Explore my work', aboutLink: 'More about me', allWork: 'View all work',
  home: { folioLabel: 'PORTFOLIO — 01', eyebrow: 'SYSTEMS ENGINEERING / PROJECT COORDINATION / CONSULTANCY', line1: 'Thoughtful systems.', line2: 'Meaningful products.', description: 'Systems engineering, project coordination, and system consultancy. A collection of my work, the decisions behind it, and the journey along the way.', selected: 'A closer look at the work.', selectedLabel: '01 / SELECTED WORK', approachLabel: '02 / HOW I THINK', approachTitle: 'Beyond the interface.', approachBody: 'The visible product is only part of the story. I’m interested in the logic, data, and decisions underneath—and how they come together to solve the right problem.', approachLink: 'Explore my case studies', footerNote: 'Built with intention. Always evolving.' },
  diagram: { label: 'MY ENGINEERING PERSPECTIVE', top: 'The experience', topSub: 'Interfaces · interactions', core: 'The foundation', coreSub: 'Backend · APIs · data', bottom: 'The intelligence', bottomSub: 'AI · workflows · integration', foot: 'Connected thinking. End to end.', coreLabel: 'PRIMARY FOCUS' },
  work: { pageTitle: 'Projects & Case Studies — Siddh Kothari', countPlural: 'projects', label: 'WORK & EXPERIENCE', title: 'Projects & Case Studies', intro: 'A closer look at the problems, responsibilities, and decisions that shaped each project.', count: 'project', placeholder: 'More stories to come.', placeholderBody: 'This collection will grow with new projects, each with its own role, context, and journey.', empty: 'No projects in this category yet.', emptyBody: 'New work will be added here as the portfolio grows.', reset: 'Show all work', read: 'Explore the project', categoryLabel: 'Filter projects by category' },
  project: { metadataSuffix: 'Project Journey', sectionNav: 'Case study sections', cardLabel: 'PROJECT', back: 'Back to Projects & Case Studies', label: 'PROJECT / CASE STUDY', role: 'MY ROLE', period: 'TIMELINE', team: 'COLLABORATION', stack: 'TECHNOLOGIES', notice: 'WBCA is part of my project portfolio. The full story and supporting details will be added here.', sections: [{ key: 'overview', title: 'The context' }, { key: 'challenge', title: 'The challenge' }, { key: 'contribution', title: 'My contribution' }, { key: 'decisions', title: 'How the system fits together' }, { key: 'outcome', title: 'The outcome' }, { key: 'lessons', title: 'What I took forward' }], journey: 'My journey on this project', journeyLabel: 'PROCESS & OWNERSHIP', visual: 'Project visual', visualNote: '[Add a WBCA screenshot or architecture diagram]', missing: 'Project not found.', missingBody: 'This project is not in the portfolio yet.' },
  about: { pageTitle: 'About — Developer Portfolio', label: 'THE PERSON BEHIND THE WORK', title: 'Curious about the whole.\nDrawn to the foundations.', story: 'My story, in my words.', portrait: '[Your photo]', portraitLabel: 'A FACE BEHIND THE WORK', portraitCaption: '[Add a short personal caption]', hobbiesLabel: 'OUTSIDE OF WORK', hobbiesTitle: 'Life beyond the screen.', hobbiesIntro: '[A few words about what you enjoy when you’re not building.]', journeyTitle: 'The journey so far.', milestones: [{ period: '[Year / period]', title: '[Where it started]', body: '[Your starting point in development and the first problem that got you interested.]' }, { period: '[Year / period]', title: '[Building deeper expertise]', body: '[How your work expanded into backend systems, AI, and full-stack development.]' }, { period: '[Year / present]', title: '[What comes next]', body: '[Your current focus, consulting interests, and the challenges you want to take on.]' }] },
  services: { pageTitle: 'Services — Developer Portfolio', label: 'WAYS WE CAN WORK TOGETHER', title: 'From the right questions\nto a working solution.', intro: 'Development, technical thinking, and delivery—with a strong backend foundation.', scope: 'ENGAGEMENT DETAILS' },
  contactPage: { pageTitle: 'Contact — Developer Portfolio', label: 'START A CONVERSATION', title: 'What are you\nworking on?', intro: 'Have a project in mind, a technical challenge, or an opportunity to discuss? Let’s find out where I can help.', emailLabel: 'EMAIL', emailPlaceholder: '[Your email address]', locationLabel: 'CITY OF ORIGIN', links: [{ key: 'github', label: 'GitHub', placeholder: '[Add your GitHub profile]' }, { key: 'linkedin', label: 'LinkedIn', placeholder: '[Add your LinkedIn profile]' }, { key: 'resume', label: 'Résumé', placeholder: 'Updated résumé coming soon' }], note: 'Contact details will be available here soon.' },
  cta: { label: 'HAVE SOMETHING IN MIND?', title: 'Let’s build something\nthat matters.', action: 'Get in touch' },
  accessibility: { skip: 'Skip to content', open: 'Open menu', close: 'Close menu', navigation: 'Main navigation' },
  footer: { copyright: 'Personal portfolio', back: 'Back to top' },
  metadata: { title: 'Siddh Kothari — Systems Engineer & Project Coordinator', description: 'Systems engineering, project coordination, and system consultancy by Siddh Kothari. Explore projects and case studies.' },
};

export const INTEGRATIONS = [{ name: 'Stripe', category: 'Payments', monogram: 'S' }, { name: 'Tailscale', category: 'Networking', monogram: 'T' }];
