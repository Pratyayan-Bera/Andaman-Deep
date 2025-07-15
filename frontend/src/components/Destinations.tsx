import React from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { MapPin, Clock, Star } from 'lucide-react';
import { destinations } from '../data/destinations';

const Destinations = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookNow = () => {
    toast('📱 We\'re taking bookings through WhatsApp and Facebook! Check the contact section below.', {
      duration: 4000,
      style: {
        background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
        color: '#fff',
        padding: '20px',
        borderRadius: '16px',
        fontSize: '16px',
        fontWeight: '600',
        maxWidth: '450px',
        textAlign: 'center',
      },
    });
    
    setTimeout(() => {
      scrollToContact();
    }, 1000);
  };

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Island Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the most beautiful islands in the Andaman & Nicobar archipelago
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div 
              key={destination.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="text-sm font-semibold">{destination.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{destination.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{destination.duration}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-teal-600">Custom Pricing</div>
                    <div className="text-xs text-gray-500">Based on your plan</div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link 
                    to={`/destination/${destination.id}`}
                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 text-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={handleBookNow}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;