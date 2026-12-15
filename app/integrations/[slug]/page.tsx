import Link from '@/components/portfolio/Link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PROJECT_INTEGRATIONS } from '@/constants/portfolio';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_INTEGRATIONS.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECT_INTEGRATIONS.find(item => item.slug === slug);
  return { title: project ? `${project.project} Tools & Integrations — Siddh Kothari` : 'Tools & Integrations — Siddh Kothari' };
}

const initials = (name: string) => name.split(/\s|&|\//).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();

export default async function ProjectIntegrationsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECT_INTEGRATIONS.find(item => item.slug === slug);
  if (!project) notFound();

  return <>
    <div className="page-heading">
      <Link href={`/projects/${project.slug}`} className="text-link back-link"><ArrowLeft size={17}/>Back to {project.project}</Link>
      <p className="eyebrow">PROJECT-SPECIFIC</p>
      <h1>{project.project} Tools &amp; Integrations</h1>
      <p>The services and external systems used for {project.project}.</p>
    </div>
    <section className="tools-library project-integration-detail" aria-label={`${project.project} tools and integrations`}>
      <div className="integration-grid">{project.tools.map(item => <article className="integration-card" key={item.name}><span className="integration-mark" aria-hidden="true">{initials(item.name)}</span><div><h2>{item.name}</h2><p>{item.category}</p></div></article>)}</div>
    </section>
  </>;
}
