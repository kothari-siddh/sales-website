import type { AnchorHTMLAttributes } from 'react';
// Plain anchor in place of next/link: vinext's client router throws on click in the static export, so links use full page loads.
export default function Link(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) { return <a {...props}/>; }
