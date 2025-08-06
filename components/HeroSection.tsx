'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, Users, Globe, Award } from 'lucide-react';

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = [
    { number: '500+', label: 'Legal Professionals' },
    { number: '99.8%', label: 'Accuracy Rate' },
    { number: '60%', label: 'Cost Reduction' },
    { number: '24/7', label: 'Global Support' },
  ];

  return (
    <section className="py-24 relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Clean Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#005D5D]/5 border border-[#005D5D]/10 rounded-full px-4 py-2 mb-8">
              <CheckCircle className="w-4 h-4 text-[#005D5D]" />
              <span className="text-[#005D5D] text-sm font-medium">Premier Legal Process Outsourcing</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] mb-6 leading-tight">
              Precision Legal Outsourcing.
              <br />
              <span className="text-[#005D5D]">Engineered for Tomorrow.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
              We unite global expertise and operational excellence to provide scalable, 
              cost-effective legal solutions for the modern U.S. enterprise.
            </p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="text-2xl lg:text-3xl font-bold text-[#005D5D] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            
            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.8s' }}>
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#005D5D] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#004848] hover:shadow-lg transition-all duration-300 group"
              >
                <span>Schedule Strategic Consultation</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center border-2 border-[#005D5D] text-[#005D5D] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#005D5D] hover:text-white transition-all duration-300"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          {/* Image Side */}
          <div className={`relative transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '0.4s' }}>
            <div className="relative">
              {/* Main Hero Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Professional legal team collaboration"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#005D5D]/20 to-transparent" />
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1C1C1C]">500+ Professionals</div>
                    <div className="text-xs text-gray-500">Global Team</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1C1C1C]">99.8% Accuracy</div>
                    <div className="text-xs text-gray-500">Quality Assured</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1C1C1C]">24/7 Support</div>
                    <div className="text-xs text-gray-500">Global Coverage</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;