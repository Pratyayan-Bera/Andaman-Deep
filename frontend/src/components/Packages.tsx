import React from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Clock, Star, Users, Heart, Mountain, Crown, Wallet, PartyPopper } from 'lucide-react';
import { packages } from '../data/packages';

const categoryIcons = {
  honeymoon: Heart,
  family: Users,
  adventure: Mountain,
  luxury: Crown,
  budget: Wallet,
  group: PartyPopper
};

const categoryColors = {
  honeymoon: 'from-pink-500 to-rose-500',
  family: 'from-blue-500 to-cyan-500',
  adventure: 'from-orange-500 to-red-500',
  luxury: 'from-purple-500 to-indigo-500',
  budget: 'from-green-500 to-emerald-500',
  group: 'from-yellow-500 to-amber-500'
};

const Packages = () => {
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
    <section id="packages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tour Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our specially curated packages designed for different travel styles and preferences. 
            Each package offers unique experiences tailored to create your perfect island getaway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => {
            const IconComponent = categoryIcons[pkg.category];
            const gradientColor = categoryColors[pkg.category];
            
            return (
              <div 
                key={pkg.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className={`absolute top-4 left-4 bg-gradient-to-r ${gradientColor} text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1`}>
                    <IconComponent className="h-4 w-4" />
                    <span className="capitalize">{pkg.category}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-amber-400 fill-current" />
                      <span className="text-sm font-semibold">{pkg.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{pkg.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{pkg.duration}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-teal-600">Custom Pricing</div>
                      <div className="text-xs text-gray-500">Based on your plan</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Ideal For:</div>
                    <div className="flex flex-wrap gap-1">
                      {pkg.idealFor.slice(0, 2).map((ideal, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {ideal}
                        </span>
                      ))}
                      {pkg.idealFor.length > 2 && (
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          +{pkg.idealFor.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link 
                      to={`/package/${pkg.id}`}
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
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Need a Custom Package?</h3>
          <p className="text-xl text-white/90 mb-6">
            Can't find the perfect package? Let us create a personalized itinerary just for you!
          </p>
          <button 
            onClick={handleBookNow}
            className="bg-white text-teal-600 font-semibold py-4 px-8 rounded-full hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
          >
            Create Custom Package
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;