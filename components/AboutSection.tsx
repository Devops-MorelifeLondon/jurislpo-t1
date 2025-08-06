'use client';

import React, { useEffect, useRef } from 'react';
import { Users, Handshake } from 'lucide-react';

const AboutSection = () => {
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

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
            The Power of a Strategic Partnership
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="scroll-reveal">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                JurisLPO was born from the strategic union of two industry leaders: 
                <strong className="text-[#005D5D]"> Juris Consultants</strong> and 
                <strong className="text-[#005D5D]"> Crox Group</strong>. This joint venture 
                combines decades of legal expertise with cutting-edge operational excellence.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Our partnership leverages Juris Consultants' deep understanding of U.S. legal 
                processes with Crox Group's proven track record in delivering scalable, 
                technology-driven solutions across global markets.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-8">
                <div className="bg-[#F9F9F9] p-6 rounded-xl">
                  <Users className="w-8 h-8 text-[#005D5D] mb-3" />
                  <h4 className="font-semibold text-[#1C1C1C] mb-2">Juris Consultants</h4>
                  <p className="text-sm text-gray-600">Legal expertise and U.S. market understanding</p>
                </div>
                <div className="bg-[#F9F9F9] p-6 rounded-xl">
                  <Handshake className="w-8 h-8 text-[#005D5D] mb-3" />
                  <h4 className="font-semibold text-[#1C1C1C] mb-2">Crox Group</h4>
                  <p className="text-sm text-gray-600">Operational excellence and technology innovation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="scroll-reveal">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Professional partnership and collaboration"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#005D5D]/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Handshake className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">United in Excellence</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Two industry leaders, one powerful vision: transforming legal process outsourcing 
                  through innovation and expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;