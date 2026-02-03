'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  department: string;
  bio: string;
  image: string;
  alt: string;
  linkedin: string;
  email: string;
  expertise: string[];
}

interface LeadershipTeamProps {
  className?: string;
}

const LeadershipTeam = ({ className = '' }: LeadershipTeamProps) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Michael Chen',
    position: 'Chief Executive Officer',
    department: 'Executive Leadership',
    bio: 'With over 25 years in logistics and supply chain management, Michael leads Precision Logistics with a vision of technology-driven operational excellence. His strategic initiatives have transformed the company into an industry leader in reliability and innovation.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a99cc915-1763299240589.png",
    alt: 'Professional Asian man in navy suit with confident smile in modern office setting',
    linkedin: 'https://linkedin.com/in/michael-chen',
    email: 'michael.chen@precisionlogistics.com',
    expertise: ['Strategic Planning', 'Operations Management', 'Business Development']
  },
  {
    id: 2,
    name: 'Sarah Martinez',
    position: 'Chief Operations Officer',
    department: 'Operations',
    bio: 'Sarah brings 20 years of operational expertise, specializing in process optimization and quality assurance. She oversees all logistics operations, ensuring our 99.8% on-time delivery rate and maintaining the highest service standards.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_121a098e2-1763295710359.png",
    alt: 'Professional Hispanic woman with long dark hair in business attire smiling confidently',
    linkedin: 'https://linkedin.com/in/sarah-martinez',
    email: 'sarah.martinez@precisionlogistics.com',
    expertise: ['Operations Excellence', 'Quality Management', 'Process Optimization']
  },
  {
    id: 3,
    name: 'David Thompson',
    position: 'Chief Technology Officer',
    department: 'Technology',
    bio: 'David leads our technology transformation, implementing AI-driven logistics solutions and real-time tracking systems. His innovations have revolutionized how we manage supply chains and deliver transparency to our clients.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_175ea645a-1763293958593.png",
    alt: 'Professional Caucasian man with short brown hair in blue shirt working on laptop',
    linkedin: 'https://linkedin.com/in/david-thompson',
    email: 'david.thompson@precisionlogistics.com',
    expertise: ['Technology Innovation', 'AI & Analytics', 'Digital Transformation']
  },
  {
    id: 4,
    name: 'Jennifer Park',
    position: 'Chief Financial Officer',
    department: 'Finance',
    bio: 'Jennifer manages financial strategy and risk management with precision and foresight. Her expertise in logistics economics has enabled sustainable growth while maintaining competitive pricing for our clients.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e20dbaf9-1763298908437.png",
    alt: 'Professional Asian woman with glasses in gray blazer reviewing documents',
    linkedin: 'https://linkedin.com/in/jennifer-park',
    email: 'jennifer.park@precisionlogistics.com',
    expertise: ['Financial Strategy', 'Risk Management', 'Cost Optimization']
  },
  {
    id: 5,
    name: 'Robert Williams',
    position: 'VP of Global Partnerships',
    department: 'Business Development',
    bio: 'Robert has built our international network spanning 25 countries, establishing strategic partnerships that enable seamless global logistics. His relationship-driven approach has been key to our expansion success.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e61d5f16-1763295594402.png",
    alt: 'Professional African American man in dark suit with warm smile in office environment',
    linkedin: 'https://linkedin.com/in/robert-williams',
    email: 'robert.williams@precisionlogistics.com',
    expertise: ['Partnership Development', 'International Relations', 'Market Expansion']
  },
  {
    id: 6,
    name: 'Emily Rodriguez',
    position: 'VP of Customer Success',
    department: 'Client Relations',
    bio: 'Emily ensures every client receives exceptional service and support. Her customer-first philosophy and proactive communication strategies have earned us a 4.9/5 client satisfaction rating.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab94352f-1763293447487.png",
    alt: 'Professional Hispanic woman with curly hair in white blouse smiling warmly',
    linkedin: 'https://linkedin.com/in/emily-rodriguez',
    email: 'emily.rodriguez@precisionlogistics.com',
    expertise: ['Customer Experience', 'Account Management', 'Service Excellence']
  }];


  return (
    <section className={`py-20 lg:py-28 bg-muted/30 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary text-sm font-heading font-semibold rounded-full mb-4">
            Leadership Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            Meet the Minds Behind Our Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our leadership team combines decades of logistics expertise with innovative thinking to deliver exceptional results for our clients.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) =>
          <div
            key={member.id}
            className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer group"
            onClick={() => setSelectedMember(member)}>

              <div className="relative h-80 overflow-hidden">
                <AppImage
                src={member.image}
                alt={member.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full px-4 py-2 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>View Profile</span>
                    <Icon name="ArrowRightIcon" size={16} />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary mb-1">
                  {member.name}
                </h3>
                <p className="text-accent font-heading font-semibold text-sm mb-2">
                  {member.position}
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  {member.department}
                </p>
                
                <div className="flex items-center space-x-3">
                  <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
                  onClick={(e) => e.stopPropagation()}>

                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                  href={`mailto:${member.email}`}
                  className="p-2 bg-accent/10 text-accent rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                  onClick={(e) => e.stopPropagation()}>

                    <Icon name="EnvelopeIcon" size={20} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedMember &&
      <div
        className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setSelectedMember(null)}>

          <div
          className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}>

            <div className="relative">
              <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-card/90 rounded-full hover:bg-muted transition-colors duration-200">

                <Icon name="XMarkIcon" size={24} className="text-primary" />
              </button>
              
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div>
                  <div className="relative h-96 rounded-xl overflow-hidden mb-6">
                    <AppImage
                    src={selectedMember.image}
                    alt={selectedMember.alt}
                    className="w-full h-full object-cover" />

                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-heading font-semibold text-muted-foreground mb-2">
                        Areas of Expertise
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedMember.expertise.map((skill, index) =>
                      <span
                        key={index}
                        className="px-3 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full">

                            {skill}
                          </span>
                      )}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 pt-4">
                      <a
                      href={selectedMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-3 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center space-x-2">

                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                      <a
                      href={`mailto:${selectedMember.email}`}
                      className="flex-1 px-4 py-3 bg-accent text-accent-foreground font-heading font-semibold rounded-lg hover:bg-accent/90 transition-colors duration-200 flex items-center justify-center space-x-2">

                        <Icon name="EnvelopeIcon" size={20} />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-heading font-bold text-primary mb-2">
                      {selectedMember.name}
                    </h3>
                    <p className="text-accent font-heading font-semibold text-lg mb-1">
                      {selectedMember.position}
                    </p>
                    <p className="text-muted-foreground">
                      {selectedMember.department}
                    </p>
                  </div>
                  
                  <div className="h-px bg-border" />
                  
                  <div>
                    <h4 className="text-lg font-heading font-bold text-primary mb-3">
                      Professional Background
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedMember.bio}
                    </p>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-6">
                    <h4 className="text-sm font-heading font-semibold text-muted-foreground mb-3">
                      Contact Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Icon name="EnvelopeIcon" size={18} className="text-accent" />
                        <a
                        href={`mailto:${selectedMember.email}`}
                        className="text-sm text-primary hover:text-accent transition-colors duration-200">

                          {selectedMember.email}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <svg className="w-[18px] h-[18px] text-secondary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        <a
                        href={selectedMember.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:text-secondary transition-colors duration-200">

                          View LinkedIn Profile
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </section>);

};

export default LeadershipTeam;