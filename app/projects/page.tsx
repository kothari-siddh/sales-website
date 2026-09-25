import { COPY } from '@/constants/portfolio';
import { ProjectLibrary } from '@/components/portfolio/ProjectLibrary';
import { CTA } from '@/components/portfolio/Layout';
export const metadata = { title: COPY.work.pageTitle };
export default function ProjectsPage() { return <><div className="page-heading"><p className="eyebrow">{COPY.work.label}</p><h1>{COPY.work.title}</h1><p>{COPY.work.intro}</p></div><ProjectLibrary/><div className="section"/><CTA/></>; }
