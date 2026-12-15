import { IntegrationDirectory } from '@/components/portfolio/IntegrationDirectory';
import { ContactBand } from '@/components/portfolio/Layout';
export const metadata = { title: 'Tools & Integrations — Siddh Kothari', description: 'Explore payment, cloud, data, and communication services by client project.' };
export default function IntegrationsPage() {
  return <>
    <header className="page-heading"><p className="eyebrow">ENGINEERING TOOLKIT</p><h1>Tools &amp; integrations</h1><p>Explore the services behind my client projects, from payment processing to live video discovery.</p></header>
    <IntegrationDirectory />
    <ContactBand />
  </>;
}
