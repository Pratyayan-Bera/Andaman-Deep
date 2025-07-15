import React from 'react';
import toast from 'react-hot-toast';
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  const scrollToDestinations = () => {
    const element = document.getElementById('destinations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlanTrip = () => {
    toast('📱 Let\'s plan your perfect island getaway! Contact us via WhatsApp or Facebook for personalized packages.', {
      duration: 5000,
      style: {
        background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
        color: '#fff',
        padding: '20px',
        borderRadius: '16px',
        fontSize: '16px',
        fontWeight: '600',
        maxWidth: '500px',
        textAlign: 'center',
      },
    });
    
    setTimeout(() => {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1000);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Explore Paradise
          <span className="block text-teal-400">Andaman & Nicobar</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover pristine beaches, crystal-clear waters, and untouched coral reefs 
          in India's most beautiful island destination.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button 
            onClick={scrollToDestinations}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <span>Explore Islands</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button 
            onClick={handlePlanTrip}
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-4 px-8 rounded-full transition-all duration-300"
          >
            Plan Your Trip
          </button>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <MapPin className="h-8 w-8 text-teal-400 mx-auto mb-2" />
            <p className="text-white/80 text-sm">572 Islands</p>
          </div>
          <div className="text-center">
            <Users className="h-8 w-8 text-teal-400 mx-auto mb-2" />
            <p className="text-white/80 text-sm">10,000+ Happy Travelers</p>
          </div>
          <div className="text-center">
            <Calendar className="h-8 w-8 text-teal-400 mx-auto mb-2" />
            <p className="text-white/80 text-sm">Year-Round Destination</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;