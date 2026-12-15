'use client';
import Link from '@/components/portfolio/Link';
import { usePathname } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Menu, X, Palette, ArrowUpRight, Mail, FileDown, MapPin } from 'lucide-react';
import { COPY, NAVIGATION, PROFILE } from '@/constants/portfolio';
const subscribeToMount = () => () => {};
export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeToMount, () => true, () => false);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="topbar">
    <Link href="/" className="topbar-brand" onClick={close}><span className="brand-monogram" aria-hidden="true">SK<span>.</span></span><span><strong>{PROFILE.name}</strong><small>{PROFILE.currentPosition}</small></span></Link>
    <nav id="navigation" aria-label={COPY.accessibility.navigation} className={open ? 'topbar-nav open' : 'topbar-nav'}>
      {NAVIGATION.map(item => <Link onClick={close} className={(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) ? 'active' : ''} aria-current={(item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)) ? 'page' : undefined} key={item.href} href={item.href}>{item.label}</Link>)}
      <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="topbar-resume" onClick={close}><FileDown size={16} aria-hidden="true"/>Resume</a>
      <Link href="/contact" className="button topbar-contact" onClick={close}>Contact me</Link>
    </nav>
    <div className="topbar-controls"><label className="theme-picker"><Palette size={16} aria-hidden="true"/><select aria-label="Color theme" value={mounted ? resolvedTheme : 'light'} onChange={event => setTheme(event.target.value)}><option value="light">Light</option><option value="dark">Dark</option><option value="warm">Warm</option></select></label><button type="button" className="menu-toggle" aria-label={open ? COPY.accessibility.close : COPY.accessibility.open} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div>
  </header>;
}
export function ContactList() {
  return <ul className="contact-list">
    <li><Mail size={16} aria-hidden="true"/><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
    <li><ArrowUpRight size={16} aria-hidden="true"/><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
    <li><ArrowUpRight size={16} aria-hidden="true"/><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
    <li><MapPin size={16} aria-hidden="true"/><span>{PROFILE.location}, India</span></li>
  </ul>;
}
export function ContactBand() {
  return <section className="contact-band" aria-labelledby="contact-band-title">
    <div>
      <h2 id="contact-band-title" className="eyebrow">Let’s build something useful.</h2>
      <p>Email me directly. I’m also on LinkedIn.</p>
      <a className="contact-band-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
    </div>
    <div className="contact-band-actions">
      <a className="button" href={`mailto:${PROFILE.email}`}><Mail size={18} aria-hidden="true"/>Email me</a>
      <a className="button button-outline" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true"/></a>
      <a className="button button-outline" href={PROFILE.resume} target="_blank" rel="noopener noreferrer"><FileDown size={18} aria-hidden="true"/>Download resume</a>
    </div>
  </section>;
}
export function Footer() {
  return <footer className="site-footer">
    <div className="site-footer-grid">
      <div><Link href="/" className="site-footer-name">{PROFILE.name}</Link><p>{PROFILE.currentPosition}</p><p>{PROFILE.location}, India</p></div>
      <div><h2>Contact</h2><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a><a href={`mailto:${PROFILE.alternateEmail}`}>{PROFILE.alternateEmail}</a></div>
      <div><h2>Profiles</h2><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={PROFILE.resume} target="_blank" rel="noopener noreferrer">Resume (PDF) <ArrowUpRight size={14}/></a></div>
    </div>
    <div className="site-footer-bottom"><span>© {new Date().getFullYear()} {PROFILE.name}</span><a href="#top">{COPY.footer.back} ↑</a></div>
  </footer>;
}
export function CTA({ projectTitle, projectSlug }: { projectTitle?: string; projectSlug?: string }) {
  const projectSpecific = Boolean(projectTitle && projectSlug);
  const title = projectSpecific ? `${projectTitle} Tools & Integrations` : 'Tools & Integrations';
  const href = projectSpecific ? `/integrations/${projectSlug}` : '/integrations';
  return <section className="tools-page-link"><div><h2>{title}</h2><p>{projectSpecific ? `The services and external systems used on ${projectTitle}.` : 'The third-party services I’ve worked with.'}</p></div><Link href={href} className="text-link">Explore {projectSpecific ? `${projectTitle} tools` : 'tools & integrations'} <ArrowUpRight size={18}/></Link></section>;
}
