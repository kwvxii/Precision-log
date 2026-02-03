'use client';

import React, { useState, useEffect } from 'react';
import ServiceCard from './ServiceCard';
import ServiceFilters from './ServiceFilters';
import ProcessFlow from './ProcessFlow';
import IntegrationShowcase from './IntegrationShowcase';
import QuoteModal from './QuoteModal';
import SearchBar from './SearchBar';

interface ServiceCardData {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  alt: string;
  features: Array<{title: string;description: string;}>;
  pricing: {level: 'Standard' | 'Premium' | 'Enterprise';description: string;};
  industries: string[];
  shipmentTypes: string[];
  regions: string[];
}

interface FilterOption {
  value: string;
  label: string;
  count: number;
}

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  alt: string;
  features: string[];
}

interface SearchSuggestion {
  id: string;
  title: string;
  category: string;
  type: 'service' | 'resource';
}

const ServicesInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedShipmentType, setSelectedShipmentType] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const services: ServiceCardData[] = [
  {
    id: 'freight-forwarding',
    title: 'International Freight Forwarding',
    shortDescription: 'Comprehensive global shipping solutions with multi-modal transportation options and customs clearance expertise.',
    fullDescription: 'Our international freight forwarding service provides end-to-end logistics management for businesses shipping goods across borders. We handle all aspects of the shipping process, from documentation to customs clearance, ensuring your cargo reaches its destination safely and on time.',
    icon: 'GlobeAltIcon',
    image: "https://images.unsplash.com/photo-1491202704525-7e579d46b928",
    alt: 'Large cargo ship loaded with colorful shipping containers sailing across blue ocean waters',
    features: [
    { title: 'Air & Ocean Freight', description: 'Flexible shipping options based on urgency and budget' },
    { title: 'Customs Brokerage', description: 'Expert handling of import/export documentation' },
    { title: 'Door-to-Door Service', description: 'Complete logistics from pickup to final delivery' },
    { title: 'Real-Time Tracking', description: 'Live shipment visibility throughout transit' }],

    pricing: {
      level: 'Premium',
      description: 'Pricing varies based on shipment size, destination, and service level. Volume discounts available for regular shippers.'
    },
    industries: ['Manufacturing', 'Retail', 'Technology', 'Automotive'],
    shipmentTypes: ['Air Freight', 'Ocean Freight', 'Express'],
    regions: ['North America', 'Europe', 'Asia Pacific', 'Latin America']
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Management',
    shortDescription: 'End-to-end supply chain optimization with inventory management, warehousing, and distribution coordination.',
    fullDescription: 'Transform your supply chain operations with our comprehensive management solutions. We provide strategic planning, execution, and continuous optimization to reduce costs, improve efficiency, and enhance customer satisfaction across your entire supply network.',
    icon: 'ChartBarIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_135ea089a-1764637482598.png",
    alt: 'Modern warehouse interior with organized inventory shelves and forklift operator managing stock',
    features: [
    { title: 'Demand Forecasting', description: 'AI-powered predictions for optimal inventory levels' },
    { title: 'Warehouse Management', description: 'Efficient storage and fulfillment operations' },
    { title: 'Distribution Planning', description: 'Optimized routing and delivery scheduling' },
    { title: 'Performance Analytics', description: 'Real-time KPI tracking and reporting' }],

    pricing: {
      level: 'Enterprise',
      description: 'Custom pricing based on supply chain complexity, volume, and integration requirements. Includes dedicated account management.'
    },
    industries: ['Manufacturing', 'Retail', 'E-commerce', 'Healthcare'],
    shipmentTypes: ['Ground', 'Air Freight', 'Ocean Freight'],
    regions: ['North America', 'Europe', 'Asia Pacific']
  },
  {
    id: 'procurement',
    title: 'Procurement Services',
    shortDescription: 'Strategic sourcing and vendor management with quality assurance and cost optimization for offshore operations.',
    fullDescription: 'Our procurement services help businesses source materials and products efficiently from global suppliers. We manage the entire procurement lifecycle, from supplier identification to quality control, ensuring you get the best value while maintaining high standards.',
    icon: 'ShoppingCartIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_115b27c97-1768425797703.png",
    alt: 'Business professionals reviewing procurement documents and supplier contracts in modern office',
    features: [
    { title: 'Supplier Network', description: 'Access to vetted global supplier database' },
    { title: 'Quality Assurance', description: 'Rigorous inspection and testing protocols' },
    { title: 'Cost Negotiation', description: 'Leverage our buying power for better rates' },
    { title: 'Risk Management', description: 'Supplier diversification and contingency planning' }],

    pricing: {
      level: 'Standard',
      description: 'Percentage-based fees on procurement value with tiered discounts for larger contracts. No upfront costs.'
    },
    industries: ['Manufacturing', 'Construction', 'Technology', 'Energy'],
    shipmentTypes: ['Ocean Freight', 'Air Freight', 'Ground'],
    regions: ['Asia Pacific', 'Europe', 'North America']
  },
  {
    id: 'warehousing',
    title: 'Warehousing & Distribution',
    shortDescription: 'Secure storage facilities with advanced inventory management systems and flexible distribution options.',
    fullDescription: 'Our state-of-the-art warehousing facilities provide secure, climate-controlled storage with advanced inventory management systems. We offer flexible distribution solutions to meet your specific business needs, from bulk storage to just-in-time delivery.',
    icon: 'BuildingStorefrontIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16c02ae6a-1768187321326.png",
    alt: 'Spacious warehouse facility with high ceilings, organized pallet racks, and modern material handling equipment',
    features: [
    { title: 'Climate Control', description: 'Temperature and humidity-controlled environments' },
    { title: 'Security Systems', description: '24/7 monitoring and access control' },
    { title: 'Inventory Tracking', description: 'Real-time stock visibility and management' },
    { title: 'Cross-Docking', description: 'Efficient transfer between inbound and outbound' }],

    pricing: {
      level: 'Standard',
      description: 'Monthly rates based on storage space and handling requirements. Flexible short-term and long-term contracts available.'
    },
    industries: ['Retail', 'E-commerce', 'Manufacturing', 'Food & Beverage'],
    shipmentTypes: ['Ground', 'Express'],
    regions: ['North America', 'Europe']
  },
  {
    id: 'customs-compliance',
    title: 'Customs & Compliance',
    shortDescription: 'Expert customs brokerage and regulatory compliance services ensuring smooth cross-border operations.',
    fullDescription: 'Navigate complex international trade regulations with confidence. Our customs and compliance experts handle all documentation, tariff classification, and regulatory requirements to ensure your shipments clear customs efficiently and legally.',
    icon: 'DocumentCheckIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19126c266-1764670092970.png",
    alt: 'Customs officer reviewing shipping documents and cargo manifests at international border checkpoint',
    features: [
    { title: 'Tariff Classification', description: 'Accurate HS code determination for optimal duties' },
    { title: 'Documentation', description: 'Complete preparation of customs paperwork' },
    { title: 'Duty Optimization', description: 'Strategies to minimize import/export costs' },
    { title: 'Regulatory Updates', description: 'Stay informed on changing trade regulations' }],

    pricing: {
      level: 'Premium',
      description: 'Per-shipment fees based on complexity and value. Monthly retainer options available for high-volume importers.'
    },
    industries: ['Manufacturing', 'Retail', 'Technology', 'Automotive'],
    shipmentTypes: ['Air Freight', 'Ocean Freight'],
    regions: ['North America', 'Europe', 'Asia Pacific', 'Latin America']
  },
  {
    id: 'project-logistics',
    title: 'Project Logistics',
    shortDescription: 'Specialized handling of oversized cargo and complex project shipments with dedicated project management.',
    fullDescription: 'For projects requiring specialized logistics solutions, our project logistics team provides comprehensive planning and execution. We handle oversized cargo, heavy machinery, and complex multi-modal shipments with precision and expertise.',
    icon: 'WrenchScrewdriverIcon',
    image: "https://images.unsplash.com/photo-1597399069243-e782acdca4d6",
    alt: 'Heavy construction equipment being loaded onto specialized transport truck at industrial site',
    features: [
    { title: 'Route Surveys', description: 'Detailed planning for oversized cargo transport' },
    { title: 'Permit Management', description: 'Handling of special transport permits and approvals' },
    { title: 'Equipment Sourcing', description: 'Specialized vehicles and handling equipment' },
    { title: 'On-Site Coordination', description: 'Dedicated project managers for complex moves' }],

    pricing: {
      level: 'Enterprise',
      description: 'Custom quotes based on project scope, equipment requirements, and timeline. Includes comprehensive project planning.'
    },
    industries: ['Construction', 'Energy', 'Mining', 'Manufacturing'],
    shipmentTypes: ['Ground', 'Ocean Freight', 'Specialized'],
    regions: ['North America', 'Latin America', 'Middle East']
  }];


  const processSteps: ProcessStep[] = [
  {
    id: 'consultation',
    title: 'Consultation',
    description: 'Understanding your unique logistics requirements',
    icon: 'ChatBubbleLeftRightIcon',
    details: [
    'Initial needs assessment and requirement gathering',
    'Analysis of current logistics challenges and pain points',
    'Identification of optimization opportunities',
    'Custom solution design based on your business goals']

  },
  {
    id: 'planning',
    title: 'Planning',
    description: 'Strategic route and resource optimization',
    icon: 'MapIcon',
    details: [
    'Route optimization for cost and time efficiency',
    'Carrier selection and capacity planning',
    'Risk assessment and contingency planning',
    'Documentation and compliance preparation']

  },
  {
    id: 'execution',
    title: 'Execution',
    description: 'Seamless implementation and monitoring',
    icon: 'TruckIcon',
    details: [
    'Coordinated pickup and transportation',
    'Real-time tracking and status updates',
    'Proactive issue resolution and communication',
    'Quality control at every checkpoint']

  },
  {
    id: 'delivery',
    title: 'Delivery',
    description: 'On-time arrival with complete transparency',
    icon: 'CheckBadgeIcon',
    details: [
    'Final mile coordination and scheduling',
    'Proof of delivery documentation',
    'Post-delivery support and feedback',
    'Performance reporting and analytics']

  }];


  const integrations: Integration[] = [
  {
    id: 'sap',
    name: 'SAP ERP',
    category: 'Enterprise Resource Planning',
    description: 'Seamless integration with SAP systems for automated order processing and inventory synchronization.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_165499b05-1764707693741.png",
    alt: 'SAP enterprise software logo on digital screen',
    features: [
    'Real-time inventory updates',
    'Automated order creation',
    'Financial data synchronization']

  },
  {
    id: 'oracle',
    name: 'Oracle NetSuite',
    category: 'Enterprise Resource Planning',
    description: 'Direct connection to NetSuite for streamlined logistics and financial operations.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_11136b1d0-1766953745910.png",
    alt: 'Oracle cloud computing platform interface',
    features: [
    'Order management integration',
    'Shipping cost allocation',
    'Multi-subsidiary support']

  },
  {
    id: 'shopify',
    name: 'Shopify',
    category: 'E-commerce Platforms',
    description: 'Connect your Shopify store for automated fulfillment and shipping label generation.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_13a29c7ab-1766960967767.png",
    alt: 'E-commerce shopping cart icon on mobile device',
    features: [
    'Automatic order import',
    'Real-time shipping rates',
    'Tracking number sync']

  },
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    category: 'E-commerce Platforms',
    description: 'WordPress e-commerce integration for seamless order fulfillment and tracking.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_18daf312f-1766499821470.png",
    alt: 'WordPress content management system dashboard',
    features: [
    'Plugin-based integration',
    'Bulk order processing',
    'Custom shipping rules']

  },
  {
    id: 'fedex',
    name: 'FedEx API',
    category: 'Carrier Integrations',
    description: 'Direct API connection to FedEx for rate quotes, label printing, and tracking.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_152ff111d-1764843364838.png",
    alt: 'Delivery truck on highway transporting packages',
    features: [
    'Live rate calculations',
    'Label generation',
    'Shipment tracking']

  },
  {
    id: 'ups',
    name: 'UPS Connect',
    category: 'Carrier Integrations',
    description: 'Integrated UPS shipping solutions with advanced tracking and delivery options.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_180a51b4e-1764641554696.png",
    alt: 'Logistics warehouse with organized shipping operations',
    features: [
    'Multi-service support',
    'Address validation',
    'Delivery notifications']

  }];


  const searchSuggestions: SearchSuggestion[] = [
  { id: 's1', title: 'International Freight Forwarding', category: 'Core Services', type: 'service' },
  { id: 's2', title: 'Supply Chain Management', category: 'Core Services', type: 'service' },
  { id: 's3', title: 'Procurement Services', category: 'Core Services', type: 'service' },
  { id: 's4', title: 'Warehousing & Distribution', category: 'Core Services', type: 'service' },
  { id: 's5', title: 'Customs & Compliance', category: 'Core Services', type: 'service' },
  { id: 's6', title: 'Project Logistics', category: 'Core Services', type: 'service' },
  { id: 'r1', title: 'Shipping Cost Calculator', category: 'Tools & Resources', type: 'resource' },
  { id: 'r2', title: 'Customs Documentation Guide', category: 'Tools & Resources', type: 'resource' },
  { id: 'r3', title: 'Supply Chain Best Practices', category: 'Tools & Resources', type: 'resource' },
  { id: 'r4', title: 'International Trade Regulations', category: 'Tools & Resources', type: 'resource' }];


  const industries: FilterOption[] = [
  { value: 'all', label: 'All Industries', count: services.length },
  { value: 'manufacturing', label: 'Manufacturing', count: 5 },
  { value: 'retail', label: 'Retail', count: 4 },
  { value: 'technology', label: 'Technology', count: 3 },
  { value: 'ecommerce', label: 'E-commerce', count: 2 },
  { value: 'automotive', label: 'Automotive', count: 2 },
  { value: 'construction', label: 'Construction', count: 2 }];


  const shipmentTypes: FilterOption[] = [
  { value: 'all', label: 'All Types', count: services.length },
  { value: 'air', label: 'Air Freight', count: 4 },
  { value: 'ocean', label: 'Ocean Freight', count: 4 },
  { value: 'ground', label: 'Ground Transportation', count: 4 },
  { value: 'express', label: 'Express Delivery', count: 2 }];


  const regions: FilterOption[] = [
  { value: 'all', label: 'All Regions', count: services.length },
  { value: 'north-america', label: 'North America', count: 5 },
  { value: 'europe', label: 'Europe', count: 4 },
  { value: 'asia-pacific', label: 'Asia Pacific', count: 4 },
  { value: 'latin-america', label: 'Latin America', count: 2 }];


  const filteredServices = services.filter((service) => {
    const matchesIndustry =
    selectedIndustry === 'all' ||
    service.industries.some((ind) => ind.toLowerCase().includes(selectedIndustry));

    const matchesShipmentType =
    selectedShipmentType === 'all' ||
    service.shipmentTypes.some((type) => type.toLowerCase().includes(selectedShipmentType));

    const matchesRegion =
    selectedRegion === 'all' ||
    service.regions.some((reg) => reg.toLowerCase().replace(' ', '-').includes(selectedRegion));

    const matchesSearch =
    searchQuery === '' ||
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesIndustry && matchesShipmentType && matchesRegion && matchesSearch;
  });

  const handleQuoteRequest = (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId);
    if (service) {
      setSelectedServiceForQuote(service.title);
      setIsQuoteModalOpen(true);
    }
  };

  const handleClearFilters = () => {
    setSelectedIndustry('all');
    setSelectedShipmentType('all');
    setSelectedRegion('all');
    setSearchQuery('');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-muted rounded w-3/4" />
            <div className="h-64 bg-muted rounded" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) =>
              <div key={i} className="h-96 bg-muted rounded" />
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm mb-6 text-primary-foreground/80">
            <span>Home</span>
            <span>/</span>
            <span className="text-primary-foreground font-medium">Services</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
              Comprehensive Logistics Solutions
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Discover our full range of services designed to optimize your supply chain, reduce costs, and deliver exceptional results across every stage of your logistics journey.
            </p>

            <SearchBar suggestions={searchSuggestions} onSearch={setSearchQuery} />
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ServiceFilters
              industries={industries}
              shipmentTypes={shipmentTypes}
              regions={regions}
              selectedIndustry={selectedIndustry}
              selectedShipmentType={selectedShipmentType}
              selectedRegion={selectedRegion}
              onIndustryChange={setSelectedIndustry}
              onShipmentTypeChange={setSelectedShipmentType}
              onRegionChange={setSelectedRegion}
              onClearFilters={handleClearFilters} />

          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-primary">{filteredServices.length}</span> of{' '}
                <span className="font-semibold text-primary">{services.length}</span> services
              </p>
            </div>

            {filteredServices.length > 0 ?
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {filteredServices.map((service) =>
              <ServiceCard key={service.id} service={service} onQuoteRequest={handleQuoteRequest} />
              )}
              </div> :

            <div className="bg-card rounded-lg shadow-sm border border-border p-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔍</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-primary mb-2">No Services Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
                <button
                onClick={handleClearFilters}
                className="px-6 py-2.5 text-sm font-heading font-semibold text-secondary border-2 border-secondary rounded-md hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">

                  Clear All Filters
                </button>
              </div>
            }
          </div>
        </div>

        <div className="mt-16 space-y-12">
          <ProcessFlow steps={processSteps} />
          <IntegrationShowcase integrations={integrations} />
        </div>
      </div>

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        serviceTitle={selectedServiceForQuote} />

    </div>);

};

export default ServicesInteractive;