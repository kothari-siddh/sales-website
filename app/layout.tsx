import type { Metadata } from 'next';
import { Header, Footer } from '@/components/portfolio/Layout';
import { COPY } from '@/constants/portfolio';
import './globals.css';
import { ThemeProvider } from '@/components/portfolio/ThemeProvider';
export const metadata: Metadata = { title: COPY.metadata.title, description: COPY.metadata.description, icons: { icon: '/favicon.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body id="top"><ThemeProvider><a className="skip-link" href="#content">{COPY.accessibility.skip}</a><div className="shell"><Header/><main id="content">{children}</main><Footer/></div></ThemeProvider></body></html>; }
