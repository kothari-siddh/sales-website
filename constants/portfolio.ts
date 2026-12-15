export const PROFILE = {
  name: 'Siddh Kothari', monogram: 'SK', role: 'Systems Engineer & Project Coordinator | System Consultancy | Full Stack AI Developer | Backend Engineer',
  specialty: 'Backend at the core.', location: 'Rajkot, Gujarat',
  photo: '', avatar: '', photoAlt: 'Professional portrait of Siddh Kothari',
  email: 'siddhkothari99@gmail.com', alternateEmail: 'kotharisiddh309@gmail.com', github: 'https://github.com/kothari-siddh', linkedin: 'https://www.linkedin.com/in/siddh-kothari-3b226222a', resume: '/Siddh-Kothari-Resume.pdf',
  linkedinLabel: 'linkedin.com/in/siddh-kothari', githubLabel: 'github.com/kothari-siddh',
  hackerrank: 'https://www.hackerrank.com/profile/siddhkothari99', leetcode: 'https://leetcode.com/Sid_90/',
  currentPosition: 'Full Stack AI Developer & Technical Consultant',
  intro: 'I’m Siddh Kothari, a Systems Engineer and Project Coordinator from Rajkot, Gujarat. My work brings together systems engineering, project coordination, and system consultancy.',
  biography: [
    "I’m a Full Stack AI Developer and Technical Consultant at Kevit.io, where I’ve spent the past 2+ years building production software for real users. I help turn early ideas into practical products—starting with AI proofs of concept, validating what works, and guiding them toward market-ready applications.",
    "My strongest areas are backend architecture and database design. I’m comfortable designing systems from the ground up, choosing between SQL and NoSQL databases, shaping data models around business needs, and building APIs that can grow with a product. I work with MySQL and MongoDB, using TypeORM or Mongoose as appropriate. I have hands-on experience with NestJS and can also work confidently with Spring Boot.",
    "On the frontend, I build clean, functional interfaces with React. I use AI tools to speed up development where it makes sense, while keeping my focus on sound engineering decisions, product needs, and maintainable systems.",
    "My work often continues beyond launch. As a technical consultant, I help clients plan future features, prioritize development, and make architecture decisions as their products evolve. I enjoy translating complex technical choices into clear options that help teams decide what to build next.",
    "I’m curious by nature and enjoy learning through podcasts, films, and travel. I believe strong engineers combine technical skill with clear communication and the ability to make complexity easier to understand.",
    "If you’re looking for someone who can take a product feature from an early AI POC toward a market-ready application, own the work end-to-end, and collaborate directly with clients, let’s connect."
],
  education: { degree: 'B.E. in Engineering', school: 'VVP Engineering College, Rajkot', year: '2025', grade: 'CGPA 8.9', href: 'https://drive.google.com/file/d/1Hp2kpjRmBImASUdHob82PIT9OsmhPtEY/view' },
  highlights: [
    { value: '2+ years', label: 'Building live, production systems' },
    { value: 'CGPA 8.9', label: 'B.E., VVP Engineering College' },
  ],
};
export const CERTIFICATES = [
  { title: 'Full Stack Web Development', issuer: 'Udemy', href: 'https://udemy-certificate.s3.amazonaws.com/image/UC-5561ce5d-c2f3-4081-9c73-898b9f318230.jpg?v=1704041420000' },
  { title: 'Java (5 Stars)', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/0b66740829c9' },
  { title: 'Java – Problem Solving', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/6901c50fe328' },
  { title: 'Kevit Certification', issuer: 'Kevit.io', href: 'https://drive.google.com/drive/folders/1y0u20YzyNfZzBh6Gw2STUAfihQcR5Mdj' },
  { title: 'Sync Internship', issuer: 'Project-based internship, Aug–Oct 2023', href: 'https://drive.google.com/drive/folders/1WA15Zz6D8Dok3x0btLIytgd4N0rOmk0T?usp=drive_link' },
];
export const ACHIEVEMENTS = [
  { title: 'Eklavya Hackathon', href: 'https://drive.google.com/drive/folders/1wqQMkYoW98FpX3bJP45MADL1RIYAmcvc?usp=drive_link' },
  { title: 'College Technical Events and Research', href: 'https://drive.google.com/drive/folders/1e0w_AQDgyo6UBquajFBqclGegEtaikji?usp=drive_link' },
];
export const HOBBIES = [
  { id: '01', title: 'Podcasts', description: 'Listening and learning on the go.' },
  { id: '02', title: 'Movies', description: 'A good story, start to finish.' },
  { id: '03', title: 'Travel', description: 'Exploring new places whenever I can.' },
];
export const NAVIGATION = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' }, { label: 'Skills', href: '/intelligence' }, { label: 'About', href: '/about' },
  { label: 'Achievements', href: '/achievements' }, { label: 'Tools & Integrations', href: '/integrations' },
];
export const STRENGTHS = [
  { title: 'Backend architecture & databases', body: 'NestJS and Node.js APIs, MySQL and MongoDB data models, and integrations such as Stripe, AWS, and Shopify.' },
  { title: 'End-to-end delivery', body: 'Owning a feature from requirements to React interface to production, on live products used every day.' },
  { title: 'Client consulting & management', body: 'Gathering requirements directly from clients, managing delivery, and guiding the roadmap after launch.' },
];
export const CATEGORIES = ['All work', 'Full-stack', 'Integration', 'Website'];
export const PROJECTS = [
  {
    slug: 'wbca', title: 'WBCA', number: '01', category: 'Full-stack', status: 'PROJECT CASE STUDY',
    summary: 'A membership and event registration platform for Western BCA, connecting players, association staff, and tournament administration.',
    role: 'Backend Developer → Full-stack Developer → Manager → Consultant',
    technologies: ['React', 'JavaScript', 'Redux', 'Vite', 'Material UI', 'Spring Boot'],
    databases: ['MySQL'],
    links: [{ label: 'Members portal', href: 'https://members.westernbca.org/login' }],
    "overview": "Western BCA brings membership records, player eligibility, event registration, payments, and elections into a shared portal. Members can manage their profiles and registrations while staff administer events, entries, roles, and reports.",
    "challenge": "Registration connects several moving parts: player qualification, roster rules, division capacity, pricing windows, and payment confirmation. The application has to carry those details between the member experience and administrative workflows.",
    "contribution": "I started on WBCA as a backend developer, then worked across the member portal and its API as a full-stack developer. I later became the manager and now contribute in a consulting role. My involvement has evolved from development to management and ongoing consultancy.",
    "decisions": "A React portal connects to a Spring Boot API, with MySQL holding membership and registration data. The API owns eligibility and registration validation, while Stripe webhooks record successful payments and create registration entries.",
    "outcome": "The implemented platform includes membership approval, event and division setup, roster verification, cart and checkout flows, entry management, and election administration.",
    journey: [
      { phase: '01', title: 'Backend Developer', detail: 'I began by building and supporting backend services and business workflows.' },
      { phase: '02', title: 'Full-stack Developer', detail: 'My work expanded across the member portal and its supporting API.' },
      { phase: '03', title: 'Client communication & requirements', detail: 'I worked directly with the client to understand needs and turn them into clear development requirements.' },
      { phase: '04', title: 'Manager', detail: 'I moved into a management role, coordinating delivery, priorities, and the development team.' },
      { phase: '05', title: 'Consultant', detail: 'I now consult with the client and guide ongoing development work.' },
    ],
    image: '/images/projects/wbca-members.jpg', period: '', team: '', notice: '', visualPlaceholder: 'React · Spring Boot · MySQL', lessons: '',
  },
  {
    slug: 'drvn', title: 'DRVN', number: '02', category: 'Full-stack', status: 'PROJECT CASE STUDY',
    summary: 'An employee operations platform for DRVN101, a Washington, DC driving school, covering customer tracking, scheduling, verification, and financial reconciliation.',
    role: 'Full-stack Developer → Manager',
    technologies: ['React', 'JavaScript', 'Vite', 'React Router', 'Material UI', 'Axios', 'NestJS', 'TypeScript', 'Express', 'TypeORM'],
    databases: ['MySQL'],
    links: [{ label: 'Live staff panel', href: 'https://staff.drvn101.com/home' }],
    "overview": "DRVN provides staff with an operational workspace for customer tracking, driving-school products and classes, instructor schedules, cash records, and reconciliation.",
    "challenge": "Front-desk records, instructional scheduling, and bookkeeping rely on connected information. Staff also need different permissions for viewing annual records, handling sensitive fields, and making changes.",
    "decisions": "The React employee panel uses a NestJS API backed by MySQL. Tracking records connect to products, verification, and drive schedules. Permission checks are enforced in the API, and Pacific time anchors business-day reporting.",
    "outcome": "Implemented workflows include daily and annual tracking, website-entry promotion, spreadsheet import and export, drive scheduling, verification, petty cash, and financial reconciliation.",
    contribution: 'I worked across the employee-facing application and backend services, gathered requirements through direct client communication, and later managed delivery.',
    journey: [
      { phase: '01', title: 'Full-stack Developer', detail: 'I developed features across the React employee panel and NestJS backend.' },
      { phase: '02', title: 'Client communication & requirements', detail: 'I gathered operational requirements directly from the client and translated them into development work.' },
      { phase: '03', title: 'Manager', detail: 'I later coordinated the project, its priorities, and delivery.' },
    ],
    image: '/images/projects/drvn.jpg', period: '', team: '', notice: '', visualPlaceholder: 'React · Material UI · NestJS · MySQL', lessons: '',
  },
  {
    slug: 'streamhub', title: 'StreamHub', number: '03', category: 'Full-stack', status: 'PROJECT CASE STUDY',
    summary: 'A streaming discovery platform with embedded viewers, branded client pages, and tools for managing channels and content.',
    role: 'Backend Developer → Full-stack Developer → Manager',
    technologies: ['React', 'JavaScript', 'TypeScript', 'Vite', 'Node.js', 'Express', 'NestJS', 'Socket.IO'],
    databases: ['MongoDB', 'Elasticsearch'],
    links: [{ label: 'Live viewer (Wolfpack Services)', href: 'https://wolfpackservices.ca/pages/livestream' }],
    "overview": "StreamHub brings live, upcoming, and recorded YouTube streams into embeddable pages. Viewers can browse content by venue, event, date, and other filters, while clients manage profiles, sponsors, and useful links.",
    "challenge": "The platform connects video discovery with configurable presentation across host websites. Viewer access, administrative controls, and client profile management each need their own application flows.",
    "decisions": "Separate React viewer, admin, and client applications connect to the main Express API. MongoDB stores domain records, Elasticsearch supports video search, YouTube provides stream metadata, and Cognito supports client authentication.",
    "outcome": "The implemented system includes stream search and filtering, configurable embedded pages, channel integration, sponsor content, client profile management, and updates over Socket.IO.",
    contribution: 'I worked first on backend services, expanded into full-stack delivery across the viewer, admin, and client applications, communicated with the client to gather requirements, and later managed the project.',
    journey: [
      { phase: '01', title: 'Backend Developer', detail: 'I began with the APIs, video workflows, integrations, and data services behind StreamHub.' },
      { phase: '02', title: 'Full-stack Developer', detail: 'My work expanded across the viewer, admin panel, client panel, and supporting services.' },
      { phase: '03', title: 'Client communication & requirements', detail: 'I worked with the client to clarify product needs and plan implementation.' },
      { phase: '04', title: 'Manager', detail: 'I later managed project priorities, coordination, and delivery.' },
    ],
    image: '/images/projects/streamhub.jpg', period: '', team: '', notice: '', visualPlaceholder: 'React · Node.js · MongoDB · Elasticsearch', lessons: '',
  },
  {
    slug: 'wlcw', title: 'WLCW', number: '04', category: 'Full-stack', status: 'PROJECT CASE STUDY',
    summary: 'A tournament operations application covering player registration, payments, bracket formation, and match scoring.',
    role: 'Full-stack Developer → Manager',
    technologies: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Material UI', 'React Router', 'NestJS', 'Mongoose'],
    databases: ['MongoDB'],
    links: [] as { label: string; href: string }[],
    "overview": "WLCW supports tournament directors managing events, players, registrations, and brackets. Public registration and score-sheet pages connect participants to the tournament workflow.",
    "challenge": "Tournament operations link registration and payment status with participant selection, bracket formation, and match progression. Director workflows and public player-facing pages need to work together.",
    "decisions": "The React application uses Redux Toolkit and API services to connect to a NestJS backend. MongoDB stores tournament data; Stripe webhook handling records payments. Bracket and match services own team formation and score validation.",
    "outcome": "Implemented capabilities include event and tournament management, player registration, payment links, player import, bracket formation, match results, and score sheets.",
    contribution: 'I worked as a full-stack developer across the tournament management application and later moved into a management role.',
    journey: [
      { phase: '01', title: 'Full-stack Developer', detail: 'I developed tournament, registration, bracket, payment, and scoring workflows across the web app and API.' },
      { phase: '02', title: 'Manager', detail: 'I later managed priorities, coordination, and development delivery.' },
    ],
    image: '', period: '', team: '', notice: '', visualPlaceholder: 'React · TypeScript · NestJS · MongoDB', lessons: '',
  },
  {
    slug: 'juan-de-fuca', title: 'Juan de Fuca', number: '05', category: 'Website', status: 'PROJECT CASE STUDY',
    summary: 'A tournament website for the Cup and Invitational, bringing event information, team rosters, schedules, and scores together.',
    role: 'Website Developer',
    technologies: ['React', 'JavaScript', 'Vite', 'React Router', 'Bootstrap', 'Swiper', 'GLightbox'],
    databases: ['No first-party database', 'Google Sheets for score data'],
    links: [{ label: 'Live site', href: 'https://juandefucacup.com/cup' }],
    "overview": "The Juan de Fuca website presents cross-border pool events between Victoria and Port Angeles. Visitors can explore tournament details, teams, schedules, champions, media, and event-specific links.",
    "challenge": "Two events share a common website structure while retaining their own themes, content, schedules, and feature availability. Score information comes from an external spreadsheet.",
    "decisions": "A shared React event page is driven by event configuration and content modules. Google Sheets supplies scoreboard data, the livestream links to StreamHub, and external services handle newsletter subscriptions and merchandise. This repository contains the website frontend, with no custom backend.",
    "outcome": "The site implements Cup and Invitational pages, event-specific themes, rosters, schedules and score displays, champions, and external newsletter and livestream connections.",
    contribution: 'I worked as the website developer, building and maintaining the event experience and its live score presentation.',
    journey: [{ phase: '01', title: 'Website Developer', detail: 'I developed the shared event website, its themed event pages, and external data connections.' }],
    image: '/images/projects/juan-de-fuca.jpg', period: '', team: '', notice: '', visualPlaceholder: 'React · Vite · Google Sheets · Mailchimp', lessons: '',
  },
  {
    slug: 'zavo', title: 'Zavo', number: '06', category: 'Integration', status: 'PROJECT CASE STUDY',
    summary: 'A Shopify middleware that connects Zavo’s stores to its platform for real-time inventory sync and order management.',
    role: 'Developer',
    technologies: ['NestJS', 'Shopify API', 'MongoDB', 'Webhooks'],
    databases: ['MongoDB'],
    links: [{ label: 'Zavo on LinkedIn', href: 'https://www.linkedin.com/company/thezavo/people/' }],
    "overview": "Zavo needed its Shopify stores to stay in step with its internal platform. The middleware connects them for real-time inventory synchronisation and order management.",
    "challenge": "Data flows both ways between Shopify and the platform, so the sync logic has to handle errors and resolve conflicts without losing updates.",
    "decisions": "",
    "outcome": "",
    contribution: 'I built the Shopify middleware for Zavo, including the sync logic, error handling, and conflict resolution between the stores and the platform.',
    journey: [],
    image: '', period: '', team: '', notice: 'More details about this project are coming soon.', visualPlaceholder: 'Shopify middleware', lessons: '',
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
  about: { pageTitle: 'About — Siddh Kothari', label: 'ABOUT ME', title: 'Backend at the core.\nClient-facing by choice.', story: 'My story', portrait: '', portraitLabel: '', portraitCaption: 'Rajkot, Gujarat', hobbiesLabel: 'OUTSIDE OF WORK', hobbiesTitle: 'Life beyond the screen.', hobbiesIntro: 'I enjoy learning outside of work too. The best engineers are curious, communicative, and good at simplifying complexity for the people around them.', journeyTitle: 'The journey so far.', milestones: [{ period: '2025', title: 'B.E. in Engineering', body: 'Graduated from VVP Engineering College, Rajkot, with a CGPA of 8.9.' }, { period: '2+ years', title: 'Full Stack Developer, Kevit.io', body: 'Building production systems in NestJS, Node.js, and React, with MySQL and MongoDB.' }, { period: 'Present', title: 'Manager and technical consultant', body: 'Managing delivery on client projects and advising clients such as WesternBCA and DRVN101 on features, priorities, and architecture after launch.' }] },
  services: { pageTitle: 'Services — Developer Portfolio', label: 'WAYS WE CAN WORK TOGETHER', title: 'From the right questions\nto a working solution.', intro: 'Development, technical thinking, and delivery—with a strong backend foundation.', scope: 'ENGAGEMENT DETAILS' },
  contactPage: { pageTitle: 'Contact — Siddh Kothari', label: 'CONTACT', title: 'Let’s talk.', intro: 'Hiring, a project, or a technical question? Email is the fastest way to reach me.', emailLabel: 'EMAIL', emailPlaceholder: '[Your email address]', locationLabel: 'CITY OF ORIGIN', links: [{ key: 'github', label: 'GitHub', placeholder: '[Add your GitHub profile]' }, { key: 'linkedin', label: 'LinkedIn', placeholder: '[Add your LinkedIn profile]' }, { key: 'resume', label: 'Résumé', placeholder: 'Updated résumé coming soon' }], note: 'Contact details will be available here soon.' },
  cta: { label: 'HAVE SOMETHING IN MIND?', title: 'Let’s build something\nthat matters.', action: 'Get in touch' },
  accessibility: { skip: 'Skip to content', open: 'Open menu', close: 'Close menu', navigation: 'Main navigation' },
  footer: { copyright: 'Personal portfolio', back: 'Back to top' },
  metadata: { title: 'Siddh Kothari — Full Stack AI Developer & Technical Consultant', description: 'Siddh Kothari: Systems Engineer & Project Coordinator, system consultancy, full stack AI developer and backend engineer. Explore projects, case studies, and resume.' },
};

type IntegrationTool = { name: string; category: string };

export const PROJECT_INTEGRATIONS = [
  { project: 'WBCA', slug: 'wbca', tools: [
    { name: 'Stripe', category: 'Payments and webhooks' }, { name: 'AWS CloudWatch Logs', category: 'Observability' },
    { name: 'Amazon S3', category: 'File storage and exports' }, { name: 'SMTP email', category: 'Transactional email delivery' },
    { name: 'CSI', category: 'League and qualification data' }, { name: 'FargoRate', category: 'Player ratings' },
    { name: 'Socket.IO', category: 'Real-time updates' }, { name: 'Power BI', category: 'Reporting and analytics' },
    { name: 'Docker', category: 'Containerization' },
  ] },
  { project: 'DRVN', slug: 'drvn', tools: [
    { name: 'AWS CloudWatch Logs', category: 'Observability' }, { name: 'Amazon S3', category: 'Imports, exports, and profile storage' },
    { name: 'SMTP email', category: 'Transactional email delivery' },
    { name: 'Socket.IO', category: 'Real-time staff updates' }, { name: 'Power BI', category: 'Operational reporting' },
    { name: 'HMAC webhooks', category: 'Signed website and email ingestion' },
  ] },
  { project: 'StreamHub', slug: 'streamhub', tools: [
    { name: 'YouTube APIs', category: 'Live and recorded video data' }, { name: 'YouTube WebSub', category: 'PubSubHubbub video notifications' },
    { name: 'AWS CloudWatch Logs', category: 'Observability' }, { name: 'Amazon SES', category: 'Email delivery' },
    { name: 'SMTP email', category: 'Transactional email delivery' },
    { name: 'Amazon S3', category: 'Media and file storage' }, { name: 'AWS Cognito', category: 'Client authentication' },
    { name: 'Elasticsearch', category: 'Video search' }, { name: 'Socket.IO', category: 'Live viewer updates' },
    { name: 'Shopify', category: 'Commerce integration' }, { name: 'WordPress', category: 'Host-site integration' },
    { name: 'Google Sheets & Drive', category: 'Analytics reporting' }, { name: 'LeadMastro CRM', category: 'Lead workflows' },
    { name: 'PushAlert', category: 'Push notifications' }, { name: 'Microsoft Teams webhooks', category: 'Operational alerts' },
  ] },
  { project: 'WLCW', slug: 'wlcw', tools: [
    { name: 'Stripe', category: 'Registration payments and webhooks' }, { name: 'Amazon S3', category: 'Event images and files' },
    { name: 'Amazon SES', category: 'Player email delivery' }, { name: 'SMTP email', category: 'Player email delivery' },
    { name: 'FargoRate', category: 'Player ratings' },
    { name: 'Socket.IO', category: 'Tournament updates' }, { name: 'AWS CloudFront', category: 'Frontend delivery' },
    { name: 'AWS CloudWatch Logs', category: 'Observability' },
  ] },
  { project: 'Juan de Fuca', slug: 'juan-de-fuca', tools: [
    { name: 'Google Sheets', category: 'Schedule and score data' }, { name: 'Mailchimp', category: 'Newsletter subscriptions' },
    { name: 'StreamHub', category: 'Livestream viewing' }, { name: 'Power BI', category: 'Embedded dashboard' },
    { name: 'SMTP email', category: 'Transactional email delivery' },
  ] },
  { project: 'Zavo', slug: 'zavo', tools: [
    { name: 'Shopify API', category: 'Inventory sync and order management' }, { name: 'Zavo webhooks', category: 'Platform events' },
    { name: 'SMTP email', category: 'Transactional email delivery' },
  ] },
] as const satisfies readonly { project: string; slug: string; tools: readonly IntegrationTool[] }[];

const integrationMap = new Map<string, IntegrationTool>();
for (const project of PROJECT_INTEGRATIONS) {
  for (const tool of project.tools as readonly IntegrationTool[]) {
    if (!integrationMap.has(tool.name)) integrationMap.set(tool.name, tool);
  }
}
export const INTEGRATIONS: IntegrationTool[] = Array.from(integrationMap.values());
