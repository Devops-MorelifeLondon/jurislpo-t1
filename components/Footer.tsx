import React from 'react';
import { Mail, Phone, FileText, Scale, Shield, Users } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1C1C1C] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Juris<span className="text-[#005D5D]">LPO</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Precision Legal Outsourcing. Engineered for Tomorrow. 
              Global expertise for modern enterprises.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-[#005D5D]" />
                <span className="text-sm text-gray-400">contact@jurislpo.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-[#005D5D]" />
                <span className="text-sm text-gray-400">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <FileText size={14} className="text-[#005D5D]" />
                <span>Contract Management</span>
              </li>
              <li className="flex items-center space-x-2">
                <Scale size={14} className="text-[#005D5D]" />
                <span>Litigation Support</span>
              </li>
              <li className="flex items-center space-x-2">
                <Shield size={14} className="text-[#005D5D]" />
                <span>IP Services</span>
              </li>
              <li className="flex items-center space-x-2">
                <Users size={14} className="text-[#005D5D]" />
                <span>Legal Research</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-[#005D5D] transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-[#005D5D] transition-colors">About Us</a></li>
              <li><a href="#why-choose-us" className="hover:text-[#005D5D] transition-colors">Why JurisLPO</a></li>
              <li><a href="#contact" className="hover:text-[#005D5D] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Information</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div>
                <h5 className="font-medium text-white mb-1">USA Office</h5>
                <p>123 Legal Plaza<br />New York, NY 10013</p>
              </div>
              <div>
                <h5 className="font-medium text-white mb-1">India Office</h5>
                <p>456 Tech Park<br />Bangalore, India 560001</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 JurisLPO. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-sm text-gray-400 hover:text-[#005D5D] transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-[#005D5D] transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-gray-400 hover:text-[#005D5D] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;