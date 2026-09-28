'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { COPY, NAVIGATION, PROFILE } from '@/constants/portfolio';
export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link href="/" className="wordmark" onClick={() => setOpen(false)}><span className="brand-mark">{PROFILE.monogram}<span>.</span></span><span>{PROFILE.name}</span></Link><div className="header-controls"><button type="button" className="theme-toggle" aria-label="Toggle light and dark mode" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}><Sun className="theme-sun" size={19}/><Moon className="theme-moon" size={19}/></button><button className="menu-toggle" aria-label={open ? COPY.accessibility.close : COPY.accessibility.open} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div><nav id="navigation" aria-label={COPY.accessibility.navigation} className={open ? 'navigation open' : 'navigation'}>{NAVIGATION.map(item => <Link onClick={() => setOpen(false)} className={pathname === item.href || item.href !== '/' && pathname.startsWith(item.href) ? 'active' : ''} key={item.href} href={item.href}>{item.label}</Link>)}<Link onClick={() => setOpen(false)} href="/integrations">Tools &amp; Integrations</Link></nav></header>;
}
export function Footer() {
  return <footer className="footer profile-footer">
    <div className="footer-grid">
      <div className="footer-identity"><Link href="/" className="footer-name">{PROFILE.name}</Link><p>{PROFILE.role}</p><p className="footer-origin">From {PROFILE.location}</p></div>
      <div className="footer-contact"><h2>Email</h2><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a><a href={`mailto:${PROFILE.alternateEmail}`}>{PROFILE.alternateEmail}</a></div>
      <div className="footer-social"><h2>Find me online</h2><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {PROFILE.name}</span><Link href="/integrations">Tools &amp; Integrations</Link><a href="#top">{COPY.footer.back} ↑</a></div>
  </footer>;
}
export function CTA({ projectTitle, projectSlug }: { projectTitle?: string; projectSlug?: string }) {
  const projectSpecific = Boolean(projectTitle && projectSlug);
  const title = projectSpecific ? `${projectTitle} Tools & Integrations` : 'Tools & Integrations';
  const href = projectSpecific ? `/integrations/${projectSlug}` : '/integrations';
  return <section className="tools-page-link"><div><h2>{title}</h2><p>{projectSpecific ? `The services and external systems used on ${projectTitle}.` : 'The third-party services I’ve worked with.'}</p></div><Link href={href} className="text-link">Explore {projectSpecific ? `${projectTitle} tools` : 'tools & integrations'} <ArrowUpRight size={18}/></Link></section>;
}
