import React from 'react';
import { Award, Users, Globe, Heart } from 'lucide-react';

const stats = [
  { icon: Users, number: '10,000+', label: 'Island Travelers' },
  { icon: Globe, number: '50+', label: 'Islands Covered' },
  { icon: Award, number: '20+', label: 'Years Experience' },
  { icon: Heart, number: '98%', label: 'Satisfaction Rate' }
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Andaman Islands Expert
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Deep Tour and Travels has been the leading specialist in Andaman & Nicobar Islands 
              tourism for over 20 years. We know every beach, every coral reef, and every hidden 
              gem across these pristine islands.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our local expertise, combined with our passion for marine conservation and 
              sustainable tourism, ensures you experience the true beauty of these islands 
              while preserving them for future generations. From luxury beach resorts to 
              adventurous diving expeditions, we craft unforgettable island experiences.
            </p>

            <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
              Learn More About Us
            </button>
          </div>

          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Andaman Islands team"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-teal-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;