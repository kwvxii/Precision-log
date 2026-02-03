import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ClientPortalInteractive from './components/ClientPortalInteractive';

export const metadata: Metadata = {
  title: 'Client Portal - PrecisionLogistics',
  description: 'Access your secure dashboard with real-time shipment tracking, analytics, documents, and account management tools for seamless logistics operations.',
};

export default function ClientPortalPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ClientPortalInteractive />
    </main>
  );
}