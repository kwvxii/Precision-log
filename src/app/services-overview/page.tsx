import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ServicesInteractive from './components/ServicesInteractive';

export const metadata: Metadata = {
  title: 'Services Overview - PrecisionLogistics',
  description: 'Explore our comprehensive logistics services including international freight forwarding, supply chain management, procurement, warehousing, customs compliance, and project logistics solutions.',
};

export default function ServicesOverviewPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <ServicesInteractive />
      </main>
    </>
  );
}