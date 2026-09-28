import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { COPY, PROJECTS } from '@/constants/portfolio';
import { CTA } from '@/components/portfolio/Layout';
export const dynamicParams = false;
export function generateStaticParams() { return PROJECTS.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = PROJECTS.find(item => item.slug === slug); return { title: project ? `${project.title} — ${COPY.project.metadataSuffix}` : COPY.project.missing }; }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find(item => item.slug === slug);
  if (!project) notFound();
  const c = COPY.project;
  return <><header className="project-heading"><Link href="/projects" className="text-link back-link"><ArrowLeft size={17}/>{c.back}</Link><p className="eyebrow">{c.label} / {project.number}</p><h1>{project.title}</h1><p className="body-large">{project.summary}</p><div className="project-meta"><div><p className="eyebrow">{c.role}</p><p>{project.role}</p></div>{project.period && <div><p className="eyebrow">{c.period}</p><p>{project.period}</p></div>}{project.team && <div><p className="eyebrow">{c.team}</p><p>{project.team}</p></div>}<div><p className="eyebrow">{c.stack}</p><p>{project.technologies.join(', ')}</p></div></div><div className="project-visual"><strong>{project.title}</strong><p>{project.visualPlaceholder}</p></div><p className="project-notice">{project.notice}</p></header><div className="case-layout"><nav className="case-nav" aria-label={c.sectionNav}>{c.sections.filter(section => project[section.key as 'overview' | 'challenge' | 'contribution' | 'decisions' | 'outcome' | 'lessons']).map(section => <a href={`#${section.key}`} key={section.key}>{section.title}</a>)}</nav><div>{c.sections.filter(section => project[section.key as 'overview' | 'challenge' | 'contribution' | 'decisions' | 'outcome' | 'lessons']).map(section => <section className="case-section" id={section.key} key={section.key}><h2>{section.title}</h2><p>{project[section.key as 'overview' | 'challenge' | 'contribution' | 'decisions' | 'outcome' | 'lessons']}</p></section>)}</div></div>{project.journey.length > 0 && <section className="project-journey"><p className="eyebrow">{c.journeyLabel}</p><h2>{c.journey}</h2><div className="journey-grid">{project.journey.map(step => <article className="journey-step" key={step.phase}><span className="eyebrow">{step.phase}</span><h3>{step.title}</h3><p>{step.detail}</p></article>)}</div></section>}<CTA/></>;
}
