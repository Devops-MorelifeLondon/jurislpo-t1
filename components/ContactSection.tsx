'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl font-bold text-[#1C1C1C] mb-4">
            Ready to Transform Your Legal Operations?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule your strategic consultation today and discover how JurisLPO can optimize your legal processes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="scroll-reveal">
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Professional consultation"
                  className="w-full h-full object-cover opacity-5"
                />
              </div>
              
              <div className="relative z-10 p-8">
              <h3 className="text-2xl font-semibold text-[#1C1C1C] mb-6">
                Get Started Today
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#005D5D] focus:border-transparent transition-colors duration-200"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#005D5D] focus:border-transparent transition-colors duration-200"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#005D5D] focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                    Tell us about your needs
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#005D5D] focus:border-transparent transition-colors duration-200 resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#005D5D] text-white px-6 py-4 rounded-lg font-medium hover:bg-[#004848] hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Send Message</span>
                </button>
              </form>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="scroll-reveal">
            <div className="relative rounded-2xl overflow-hidden shadow-lg mb-8">
              <img
                src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop"
                alt="Global offices"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#005D5D]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-xl font-bold mb-2">Global Presence</h3>
                <p className="text-white/90 text-sm">Serving clients across multiple time zones with 24/7 support</p>
              </div>
            </div>
            
            <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#1C1C1C] mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1C1C1C] mb-1">Email</h4>
                    <p className="text-gray-600">contact@jurislpo.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#1C1C1C] mb-1">Phone</h4>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Locations */}
            <div>
              <h4 className="text-lg font-semibold text-[#1C1C1C] mb-4">
                Our Offices
              </h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <h5 className="font-medium text-[#1C1C1C]">USA Office</h5>
                    <p className="text-gray-600">
                      123 Legal Plaza<br />
                      New York, NY 10013
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#005D5D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#005D5D]" />
                  </div>
                  <div>
                    <h5 className="font-medium text-[#1C1C1C]">India Office</h5>
                    <p className="text-gray-600">
                      456 Tech Park<br />
                      Bangalore, India 560001
                    </p>
                  </div>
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

export default ContactSection;