import { PROJECTS } from '@/constants/portfolio';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { CTA } from '@/components/portfolio/Layout';
export const metadata = { title: 'Case Studies — Developer Portfolio' };
export default function CaseStudiesPage() { return <><div className="page-heading"><p className="eyebrow">THE THINKING BEHIND THE WORK</p><h1>Case studies.</h1><p>The challenges, technical decisions, and lessons behind my projects.</p></div><section className="case-study-list">{PROJECTS.map(project => <ProjectCard key={project.slug} project={project}/>)}</section><CTA/></>; }
