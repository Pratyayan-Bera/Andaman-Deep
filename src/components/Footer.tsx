import React from 'react';
import { Anchor, Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Anchor className="h-8 w-8 text-teal-400" />
              <span className="text-2xl font-bold">Deep Tour And Travels</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner for exploring the pristine beauty of Andaman & Nicobar Islands. 
              Creating unforgettable island memories since 2005.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
              <Youtube className="h-6 w-6 text-gray-400 hover:text-teal-400 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['About Us', 'Island Packages', 'Water Sports', 'Diving', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Islands</h3>
            <ul className="space-y-2">
              {['Havelock Island', 'Neil Island', 'Port Blair', 'Ross Island', 'Baratang Island'].map((destination) => (
                <li key={destination}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                    {destination}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Island Updates</h3>
            <p className="text-gray-400 mb-4">
              Get the latest updates on island packages, weather conditions, and special offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
              />
              <button className="bg-teal-600 hover:bg-teal-700 px-4 py-2 rounded-r-lg transition-colors duration-200">
                <Mail className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Deep Tour & Travels. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Booking Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;