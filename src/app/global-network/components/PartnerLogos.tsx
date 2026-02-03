import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface Partner {
  id: number;
  name: string;
  logo: string;
  alt: string;
  category: string;
}

const PartnerLogos = () => {
  const majorPartners: Partner[] = [
  {
    id: 1,
    name: 'Boeing',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1dc110b76-1766595679355.png",
    alt: 'Boeing aerospace company logo in blue and white',
    category: 'Aerospace'
  },
  {
    id: 2,
    name: 'Caterpillar',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_170ac2c91-1767155582592.png",
    alt: 'Caterpillar heavy machinery company logo in yellow and black',
    category: 'Manufacturing'
  },
  {
    id: 3,
    name: 'General Electric',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_11ccadb4a-1769727975594.png",
    alt: 'General Electric industrial conglomerate logo in blue circle',
    category: 'Industrial'
  },
  {
    id: 4,
    name: 'Siemens',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d3824200-1766987826400.png",
    alt: 'Siemens technology company logo in teal and white',
    category: 'Technology'
  },
  {
    id: 5,
    name: 'Honeywell',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1316ce17f-1766995754042.png",
    alt: 'Honeywell industrial technology logo in red and black',
    category: 'Industrial'
  },
  {
    id: 6,
    name: 'Schneider Electric',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_16bfb6430-1767339633736.png",
    alt: 'Schneider Electric energy management logo in green',
    category: 'Energy'
  }];


  return (
    <div className="bg-card rounded-lg p-8 border border-border shadow-sm">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-heading font-bold text-primary mb-2">Trusted by Industry Leaders</h3>
        <p className="text-muted-foreground">Strategic partnerships with Fortune 500 companies worldwide</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {majorPartners.map((partner) =>
        <div
          key={partner.id}
          className="group flex flex-col items-center justify-center p-4 bg-muted/30 rounded-lg hover:bg-muted transition-all duration-300 hover:shadow-sm">

            <div className="w-20 h-20 mb-3 overflow-hidden rounded-lg bg-white flex items-center justify-center">
              <AppImage
              src={partner.logo}
              alt={partner.alt}
              className="w-full h-full object-contain p-2 grayscale group-hover:grayscale-0 transition-all duration-300" />

            </div>
            <span className="text-xs text-muted-foreground font-medium">{partner.category}</span>
          </div>
        )}
      </div>

      <div className="mt-8 pt-8 border-t border-border text-center">
        <p className="text-sm text-muted-foreground mb-4">Join our network of 200+ global partners</p>
        <button className="px-6 py-2.5 bg-secondary text-secondary-foreground rounded-lg font-heading font-semibold hover:bg-secondary/90 transition-all duration-300 hover:shadow-interactive">
          Become a Partner
        </button>
      </div>
    </div>);

};

export default PartnerLogos;