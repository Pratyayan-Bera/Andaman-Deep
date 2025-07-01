import React from 'react';
import { Ship, Hotel, Camera, Shield, MapPin, Headphones } from 'lucide-react';

const services = [
  {
    icon: Ship,
    title: 'Ferry & Cruise Booking',
    description: 'Comfortable ferry rides and luxury cruise options between islands with scenic routes.'
  },
  {
    icon: Hotel,
    title: 'Island Accommodation',
    description: 'Beach resorts, eco-lodges, and budget stays with stunning ocean views.'
  },
  {
    icon: Camera,
    title: 'Water Sports & Diving',
    description: 'Scuba diving, snorkeling, sea walking, and water sports with certified instructors.'
  },
  {
    icon: Shield,
    title: 'Travel Insurance',
    description: 'Comprehensive coverage for island adventures and water activities.'
  },
  {
    icon: MapPin,
    title: 'Custom Island Tours',
    description: 'Personalized itineraries covering beaches, historical sites, and hidden gems.'
  },
  {
    icon: Headphones,
    title: '24/7 Island Support',
    description: 'Round-the-clock assistance during your island adventure.'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Island Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need for the perfect Andaman & Nicobar Islands experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:from-teal-100 hover:to-cyan-100 transition-all duration-300 hover:shadow-lg"
              >
                <div className="bg-teal-600 rounded-full w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;