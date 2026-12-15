import Link from '@/components/portfolio/Link';
import { COPY } from '@/constants/portfolio';
export default function NotFound() { return <div className="page-heading"><p className="eyebrow">404</p><h1>{COPY.project.missing}</h1><p>{COPY.project.missingBody}</p><Link href="/projects" className="button about-work-link">{COPY.project.back}</Link></div>; }
