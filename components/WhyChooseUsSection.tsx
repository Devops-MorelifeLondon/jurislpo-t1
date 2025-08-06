'use client';

import React, { useEffect, useRef } from 'react';
import { DollarSign, Users2, Target, Globe2 } from 'lucide-react';

const WhyChooseUsSection = () => {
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

  const benefits = [
    {
      icon: DollarSign,
      title: 'Cost Efficiency',
      description: 'Reduce operational costs by up to 60% while maintaining superior quality standards.',
      stats: '60% Cost Reduction',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      icon: Users2,
      title: 'Scalable Teams',
      description: 'Access to 500+ legal professionals ready to scale with your business needs.',
      stats: '500+ Professionals',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      icon: Target,
      title: 'Unmatched Accuracy',
      description: '99.8% accuracy rate across all deliverables with comprehensive quality assurance.',
      stats: '99.8% Accuracy',
      image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      icon: Globe2,
      title: 'Cross-Border Expertise',
      description: 'Multi-jurisdictional knowledge covering US, UK, Canada, and Australia.',
      stats: '4 Jurisdictions',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
  ];

  const clientLogos = [
    { name: 'AmLaw 100 Firm', logo: 'A100' },
    { name: 'Global Corp', logo: 'GC' },
    { name: 'Tech Solutions', logo: 'TS' },
    { name: 'Legal Partners', logo: 'LP' },
    { name: 'Enterprise Law', logo: 'EL' },
    { name: 'Corporate Legal', logo: 'CL' },
  ];

  return (
    <section ref={sectionRef} id="why-choose-us" className="py-20 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
            Why Choose JurisLPO
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-leading capabilities that deliver measurable results for your legal operations.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="scroll-reveal bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Benefit Image */}
              <div className="relative h-32 overflow-hidden">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              <div className="p-8 text-center">
                <div className="w-16 h-16 bg-[#005D5D]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#005D5D] transition-colors duration-300">
                  <benefit.icon className="w-8 h-8 text-[#005D5D] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-[#1C1C1C] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {benefit.description}
                </p>
                <div className="text-2xl font-bold text-[#005D5D]">
                  {benefit.stats}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="scroll-reveal">
          <div className="text-center mb-8">
            <h3 className="text-lg font-medium text-gray-500 mb-8">
              Trusted by Leading Law Firms and Corporations
            </h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <span className="text-lg font-bold text-[#1C1C1C]">
                  {client.logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;