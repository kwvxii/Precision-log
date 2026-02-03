import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';
import GlobalNetworkInteractive from './components/GlobalNetworkInteractive';

export const metadata: Metadata = {
  title: 'Global Network - PrecisionLogistics',
  description: 'Explore our worldwide partnership network with interactive map showing capabilities, major shipping routes, and strategic partnerships across six continents.',
};

export default function GlobalNetworkPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="w-full px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                <Icon name="GlobeAltIcon" size={32} className="text-accent" />
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
                Our Global Network
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Strategic partnerships spanning six continents, connecting your business to the world's most reliable logistics infrastructure with 200+ trusted partners and daily service to major trade routes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-card rounded-lg p-6 border border-border text-center shadow-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-full mb-4">
                  <Icon name="BuildingOfficeIcon" size={24} className="text-secondary" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-primary mb-2">200+</h3>
                <p className="text-sm text-muted-foreground">Global Partners</p>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border text-center shadow-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-success/10 rounded-full mb-4">
                  <Icon name="MapPinIcon" size={24} className="text-success" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-primary mb-2">65+</h3>
                <p className="text-sm text-muted-foreground">Countries Covered</p>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border text-center shadow-sm">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
                  <Icon name="TruckIcon" size={24} className="text-accent" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-primary mb-2">24/7</h3>
                <p className="text-sm text-muted-foreground">Operations Support</p>
              </div>
            </div>

            <GlobalNetworkInteractive />

            <div className="mt-12 bg-gradient-to-r from-primary to-secondary rounded-lg p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-4">
                Ready to Expand Your Reach?
              </h2>
              <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
                Join our network of industry leaders and gain access to world-class logistics infrastructure, strategic partnerships, and unmatched operational excellence.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-heading font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-interactive flex items-center space-x-2">
                  <Icon name="ChatBubbleLeftRightIcon" size={20} />
                  <span>Contact Partnership Team</span>
                </button>
                <button className="px-8 py-3 bg-card text-primary rounded-lg font-heading font-semibold hover:bg-card/90 transition-all duration-300 hover:shadow-interactive flex items-center space-x-2">
                  <Icon name="DocumentTextIcon" size={20} />
                  <span>Download Network Guide</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-primary text-primary-foreground py-8">
        <div className="w-full px-4 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-sm opacity-80">
              &copy; {new Date().getFullYear()} PrecisionLogistics. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}