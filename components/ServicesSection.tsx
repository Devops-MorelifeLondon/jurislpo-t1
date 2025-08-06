'use client';

import React, { useEffect, useRef } from 'react';
import { FileText, Scale, Shield, Users, Briefcase, Globe } from 'lucide-react';

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: FileText,
      title: 'Contract Management',
      description: 'Comprehensive contract lifecycle management from drafting to compliance monitoring.',
      image: 'https://images.pexels.com/photos/4427430/pexels-photo-4427430.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      size: 'large',
    },
    {
      icon: Scale,
      title: 'Litigation Support',
      description: 'Document review, discovery, and case preparation services.',
      image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      size: 'medium',
    },
    {
      icon: Shield,
      title: 'IP Services',
      description: 'Patent research, trademark filing, and intellectual property portfolio management.',
      image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      size: 'medium',
    },
    {
      icon: Users,
      title: 'Legal Research',
      description: 'In-depth legal research and analysis across multiple jurisdictions.',
      image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      size: 'large',
    },
    {
      icon: Briefcase,
      title: 'Compliance',
      description: 'Regulatory compliance monitoring and reporting solutions.',
      image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      size: 'medium',
    },
    {
      icon: Globe,
      title: 'Cross-Border Legal',
      description: 'International legal support with multi-jurisdictional expertise.',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      size: 'medium',
    },
  ];

  return (
    <section ref={sectionRef} id="services" className="py-20 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive legal process outsourcing solutions designed to scale with your business needs.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {services.map((service, index) => (
            <div
              key={index}
              className={`scroll-reveal group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 hover:border-[#005D5D]/20 ${
                service.size === 'large' ? 'lg:col-span-2' : ''
              } overflow-hidden`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Service Image */}
              <div className="relative h-32 -m-8 mb-6 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#005D5D]/10 rounded-xl flex items-center justify-center group-hover:bg-[#005D5D] transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-[#005D5D] group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3 group-hover:text-[#005D5D] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;