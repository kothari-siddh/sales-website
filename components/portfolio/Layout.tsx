'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { COPY, NAVIGATION, PROFILE, INTEGRATIONS } from '@/constants/portfolio';
export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link href="/" className="wordmark" onClick={() => setOpen(false)}><span className="brand-mark">{PROFILE.monogram}<span>.</span></span><span>{PROFILE.name}</span></Link><div className="header-controls"><button type="button" className="theme-toggle" aria-label="Toggle light and dark mode" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}><Sun className="theme-sun" size={19}/><Moon className="theme-moon" size={19}/></button><button className="menu-toggle" aria-label={open ? COPY.accessibility.close : COPY.accessibility.open} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div><nav id="navigation" aria-label={COPY.accessibility.navigation} className={open ? 'navigation open' : 'navigation'}>{NAVIGATION.map(item => <Link onClick={() => setOpen(false)} className={pathname === item.href || item.href !== '/' && pathname.startsWith(item.href) ? 'active' : ''} key={item.href} href={item.href}>{item.label}</Link>)}<Link onClick={() => setOpen(false)} href="/integrations">Tools &amp; Integrations</Link></nav></header>;
}
export function Footer() { return <footer className="footer"><span>{PROFILE.name} <span className="muted">/ {COPY.footer.copyright}</span></span><span className="muted">{COPY.home.footerNote}</span><Link href="/contact">Contact</Link><a href="#top">{COPY.footer.back} ↑</a></footer>; }
export function CTA() { return <section className="integrations-section"><div><p className="eyebrow">CONNECTED TO THE WORK</p><h2>Tools &amp; Integrations</h2><p className="body-large">Third-party services I’ve worked with.</p></div><div className="integration-grid">{INTEGRATIONS.map(item => <article className="integration-card" key={item.name}><span className="integration-mark" aria-hidden="true">{item.monogram}</span><div><h3>{item.name}</h3><p>{item.category}</p></div></article>)}</div></section>; }
