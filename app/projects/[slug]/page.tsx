import Link from '@/components/portfolio/Link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { COPY, PROJECTS } from '@/constants/portfolio';
import { CTA, ContactBand } from '@/components/portfolio/Layout';
import { ProjectVisual } from '@/components/portfolio/ProjectVisual';
type SectionKey = 'overview' | 'challenge' | 'contribution' | 'decisions' | 'outcome' | 'lessons';
export const dynamicParams = false;
export function generateStaticParams() { return PROJECTS.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = PROJECTS.find(item => item.slug === slug); return { title: project ? `${project.title} — ${COPY.project.metadataSuffix}` : COPY.project.missing, description: project?.summary }; }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find(item => item.slug === slug);
  if (!project) notFound();
  const c = COPY.project;
  const sections = c.sections.filter(section => project[section.key as SectionKey]);
  return <>
    <header className="case-head">
      <Link href="/projects" className="text-link back-link"><ArrowLeft size={17}/>{c.back}</Link>
      <p className="eyebrow">{project.category.toUpperCase()} · CASE STUDY {project.number}</p>
      <h1>{project.title}</h1>
      <p className="case-lead">{project.summary}</p>
    </header>
    <ProjectVisual project={project} className="case-visual"/>
    <div className="case-body">
      <aside className="case-facts" aria-label="Project facts">
        <div><p className="eyebrow">{c.role}</p><p>{project.role}</p></div>
        <div><p className="eyebrow">TECH STACK</p><ul className="chips">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul></div>
        {project.databases.length > 0 && <div><p className="eyebrow">DATABASE &amp; DATA</p><ul className="chips">{project.databases.map(db => <li key={db}>{db}</li>)}</ul></div>}
        {project.links.length > 0 && <div><p className="eyebrow">LINKS</p>{project.links.map(link => <a className="case-link" href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>{link.label} <ArrowUpRight size={15}/></a>)}</div>}
        {sections.length > 1 && <nav aria-label={c.sectionNav}><p className="eyebrow">ON THIS PAGE</p>{sections.map(section => <a href={`#${section.key}`} key={section.key}>{section.title}</a>)}</nav>}
      </aside>
      <div className="case-main">
        {sections.map(section => <section className="case-section" id={section.key} key={section.key}><h2>{section.title}</h2><p>{project[section.key as SectionKey]}</p></section>)}
        {project.journey.length > 0 && <section className="case-section" aria-labelledby="journey-title"><h2 id="journey-title">{c.journey}</h2><ol className="journey-list">{project.journey.map(step => <li key={step.phase}><strong>{step.title}</strong><p>{step.detail}</p></li>)}</ol></section>}
      </div>
    </div>
    <CTA projectTitle={project.title} projectSlug={project.slug}/>
    <ContactBand/>
  </>;
}
