export const PROFILE = {
  name: 'Siddh Kothari', monogram: 'SK', role: 'Systems Engineer & Project Coordinator | System Consultancy',
  specialty: 'Backend at the core.', location: 'Rajkot, Gujarat',
  photo: '', photoAlt: 'Portrait of Siddh Kothari',
  email: 'siddhkothari99@gmail.com', alternateEmail: 'kotharisiddh309@gmail.com', github: 'https://github.com/kothari-siddh', linkedin: 'https://www.linkedin.com/in/siddh-kothari-3b226222a', resume: '',
  intro: 'I build across the stack, with a deeper focus on the systems behind it. My work brings together development, AI, and the thinking that connects technology to real problems.',
  biography: '[Share how you got into development, what drew you to backend engineering and AI, and the kind of work you want to do next.]',
};
export const HOBBIES = [
  { id: '01', title: '[Hobby or interest]', description: '[What you enjoy about it and how you spend time on it.]' },
  { id: '02', title: '[Hobby or interest]', description: '[An activity that helps you recharge or explore something new.]' },
  { id: '03', title: '[Hobby or interest]', description: '[Something you enjoy outside your professional work.]' },
];
export const NAVIGATION = [
  { label: 'Home', href: '/' }, { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' }, { label: 'Case Studies', href: '/case-studies' },
];
export const CATEGORIES = ['All work', 'Backend & systems', 'AI & automation', 'Full-stack', 'To be categorized'];
export const PROJECTS = [{
  slug: 'wbca', title: 'WBCA', category: 'To be categorized', number: '01',
  summary: '[Add a short description of WBCA: who it serves, the problem it solves, and what makes the work meaningful.]',
  role: '[Your role on WBCA]', period: '[Project dates]', team: '[Team / collaboration]',
  status: 'Story in progress', visualPlaceholder: '[Add a WBCA screenshot or architecture diagram]', notice: 'WBCA is part of my project portfolio. The full story and supporting details will be added here.', technologies: ['[Add technologies]'],
  overview: '[Introduce WBCA, its users, and the context behind the project.]',
  challenge: '[What needed to change? Describe the initial problem, technical constraints, and business needs.]',
  contribution: '[Explain exactly what you owned, built, managed, or advised on. Separate your contribution from the team’s work.]',
  decisions: '[Describe an important technical decision, the alternatives you considered, and why you chose this approach.]',
  outcome: '[Add verified results, shipped features, or qualitative improvements. Include metrics only where available.]',
  lessons: '[What did this project teach you? Explain how your approach or responsibilities evolved.]',
  journey: [
    { phase: '01', title: 'Understanding the problem', detail: '[How you joined the project, clarified requirements, and identified the real challenge.]' },
    { phase: '02', title: 'Finding the approach', detail: '[Your role in planning, architecture, priorities, and technical trade-offs.]' },
    { phase: '03', title: 'Building & collaborating', detail: '[What you implemented, how you worked with others, and the challenges you resolved.]' },
    { phase: '04', title: 'Delivering & reflecting', detail: '[What was delivered, your impact, and what you would do differently.]' },
  ],
}];
export const SERVICES = [
  { number: '01', title: 'Backend engineering', description: 'The foundation behind the product. APIs, application logic, data flows, and integrations.', details: ['API & system design', 'Database & data workflows', 'Service integrations'], note: '[Add your backend stack and examples of systems you have built.]' },
  { number: '02', title: 'AI & full-stack development', description: 'Connecting intelligent features to useful, usable applications—from the interface to the underlying services.', details: ['AI-enabled applications', 'End-to-end web development', 'Workflow automation'], note: '[Add your AI experience, frameworks, and the solutions you can deliver.]' },
  { number: '03', title: 'Consulting & delivery', description: 'Helping shape the problem, assess technical options, and organize the path from an idea to a working product.', details: ['Technical discovery', 'Architecture & implementation planning', 'Project coordination'], note: '[Add your consulting scope, management responsibilities, and engagement options.]' },
];
export const COPY = {
  contact: 'Let’s talk', viewWork: 'Explore my work', aboutLink: 'More about me', allWork: 'View all work',
  home: { folioLabel: 'PORTFOLIO — 01', eyebrow: 'SYSTEMS ENGINEERING / PROJECT COORDINATION / CONSULTANCY', line1: 'Thoughtful systems.', line2: 'Meaningful products.', description: 'Systems engineering, project coordination, and system consultancy. A collection of my work, the decisions behind it, and the journey along the way.', selected: 'A closer look at the work.', selectedLabel: '01 / SELECTED WORK', approachLabel: '02 / HOW I THINK', approachTitle: 'Beyond the interface.', approachBody: 'The visible product is only part of the story. I’m interested in the logic, data, and decisions underneath—and how they come together to solve the right problem.', approachLink: 'Explore my case studies', footerNote: 'Built with intention. Always evolving.' },
  diagram: { label: 'MY ENGINEERING PERSPECTIVE', top: 'The experience', topSub: 'Interfaces · interactions', core: 'The foundation', coreSub: 'Backend · APIs · data', bottom: 'The intelligence', bottomSub: 'AI · workflows · integration', foot: 'Connected thinking. End to end.', coreLabel: 'PRIMARY FOCUS' },
  work: { pageTitle: 'Work — Developer Portfolio', countPlural: 'projects', label: 'THE PROJECT LIBRARY', title: 'Different projects.\nDifferent journeys.', intro: 'A closer look at the problems, responsibilities, and decisions that shaped each project.', count: 'project', placeholder: 'More stories to come.', placeholderBody: 'This collection will grow with new projects, each with its own role, context, and journey.', empty: 'No projects in this category yet.', emptyBody: 'New work will be added here as the portfolio grows.', reset: 'Show all work', read: 'Explore the project', categoryLabel: 'Filter projects by category' },
  project: { metadataSuffix: 'Project Journey', sectionNav: 'Case study sections', cardLabel: 'PROJECT', back: 'Back to all work', label: 'PROJECT / CASE STUDY', role: 'MY ROLE', period: 'TIMELINE', team: 'COLLABORATION', stack: 'TECHNOLOGIES', notice: 'WBCA is part of my project portfolio. The full story and supporting details will be added here.', sections: [{ key: 'overview', title: 'The context' }, { key: 'challenge', title: 'The challenge' }, { key: 'contribution', title: 'My contribution' }, { key: 'decisions', title: 'The decisions behind the work' }, { key: 'outcome', title: 'The outcome' }, { key: 'lessons', title: 'What I took forward' }], journey: 'My journey on this project', journeyLabel: 'PROCESS & OWNERSHIP', visual: 'Project visual', visualNote: '[Add a WBCA screenshot or architecture diagram]', missing: 'Project not found.', missingBody: 'This project is not in the portfolio yet.' },
  about: { pageTitle: 'About — Developer Portfolio', label: 'THE PERSON BEHIND THE WORK', title: 'Curious about the whole.\nDrawn to the foundations.', story: 'My story, in my words.', portrait: '[Your photo]', portraitLabel: 'A FACE BEHIND THE WORK', portraitCaption: '[Add a short personal caption]', hobbiesLabel: 'OUTSIDE OF WORK', hobbiesTitle: 'Life beyond the screen.', hobbiesIntro: '[A few words about what you enjoy when you’re not building.]', journeyTitle: 'The journey so far.', milestones: [{ period: '[Year / period]', title: '[Where it started]', body: '[Your starting point in development and the first problem that got you interested.]' }, { period: '[Year / period]', title: '[Building deeper expertise]', body: '[How your work expanded into backend systems, AI, and full-stack development.]' }, { period: '[Year / present]', title: '[What comes next]', body: '[Your current focus, consulting interests, and the challenges you want to take on.]' }] },
  services: { pageTitle: 'Services — Developer Portfolio', label: 'WAYS WE CAN WORK TOGETHER', title: 'From the right questions\nto a working solution.', intro: 'Development, technical thinking, and delivery—with a strong backend foundation.', scope: 'ENGAGEMENT DETAILS' },
  contactPage: { pageTitle: 'Contact — Developer Portfolio', label: 'START A CONVERSATION', title: 'What are you\nworking on?', intro: 'Have a project in mind, a technical challenge, or an opportunity to discuss? Let’s find out where I can help.', emailLabel: 'EMAIL', emailPlaceholder: '[Your email address]', locationLabel: 'CITY OF ORIGIN', links: [{ key: 'github', label: 'GitHub', placeholder: '[Add your GitHub profile]' }, { key: 'linkedin', label: 'LinkedIn', placeholder: '[Add your LinkedIn profile]' }, { key: 'resume', label: 'Résumé', placeholder: 'Updated résumé coming soon' }], note: 'Contact details will be available here soon.' },
  cta: { label: 'HAVE SOMETHING IN MIND?', title: 'Let’s build something\nthat matters.', action: 'Get in touch' },
  accessibility: { skip: 'Skip to content', open: 'Open menu', close: 'Close menu', navigation: 'Main navigation' },
  footer: { copyright: 'Personal portfolio', back: 'Back to top' },
  metadata: { title: 'Siddh Kothari — Systems Engineer & Project Coordinator', description: 'Systems engineering, project coordination, and system consultancy by Siddh Kothari. Explore projects and case studies.' },
};

export const INTEGRATIONS = [{ name: 'Stripe', category: 'Payments', monogram: 'S' }, { name: 'Tailscale', category: 'Networking', monogram: 'T' }];
