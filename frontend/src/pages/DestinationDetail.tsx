import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, MapPin, Clock, Star, Calendar, Users, Camera, Play, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { destinations } from '../data/destinations';
import Header from '../components/Header';
import Footer from '../components/Footer';

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const destination = destinations.find(dest => dest.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const handleBookNow = () => {
    toast('📱 We\'re taking bookings through WhatsApp and Facebook! Contact us directly for the best deals.', {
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
      navigate('/#contact');
      setTimeout(() => {
        const element = document.getElementById('contact');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }, 1500);
  };

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Destination not found</h1>
          <Link to="/" className="text-teal-600 hover:text-teal-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % destination.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + destination.gallery.length) % destination.gallery.length);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'inclusions', label: 'What\'s Included' }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden mt-20">
        <img 
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <Link 
              to="/"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-4 transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Destinations</span>
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{destination.shortName}</h1>
            <div className="flex items-center justify-center space-x-6 text-lg">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{destination.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-amber-400 fill-current" />
                <span>{destination.rating}</span>
              </div>
              <div className="text-lg font-medium text-teal-400">
                Custom Pricing Based on Your Plan
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-teal-600 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">About {destination.shortName}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {destination.detailedDescription}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {destination.description}
                </p>
              </div>

              {/* Video Section */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Experience the Beauty</h3>
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src={destination.videoUrl}
                    title={`${destination.name} Video`}
                    className="w-full h-full"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="bg-teal-600 rounded-full p-1">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Activities</h3>
                <div className="flex flex-wrap gap-3">
                  {destination.activities.map((activity, index) => (
                    <span
                      key={index}
                      className="bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Facts */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Facts</h3>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-700">Area:</span>
                    <span className="ml-2 text-gray-600">{destination.facts.area}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Population:</span>
                    <span className="ml-2 text-gray-600">{destination.facts.population}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Famous For:</span>
                    <span className="ml-2 text-gray-600">{destination.facts.famousFor}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Climate:</span>
                    <span className="ml-2 text-gray-600">{destination.facts.climate}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Languages:</span>
                    <span className="ml-2 text-gray-600">{destination.facts.language}</span>
                  </div>
                </div>
              </div>

              {/* Best Time to Visit */}
              <div className="bg-teal-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 text-teal-600 mr-2" />
                  Best Time to Visit
                </h3>
                <p className="text-gray-700">{destination.bestTimeToVisit}</p>
              </div>

              {/* How to Reach */}
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 text-blue-600 mr-2" />
                  How to Reach
                </h3>
                <p className="text-gray-700">{destination.howToReach}</p>
              </div>

              {/* Book Now */}
              <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Ready to Explore?</h3>
                <p className="text-white/90 mb-4">Book your {destination.shortName} adventure today!</p>
                <div className="text-lg font-medium mb-4 text-white/90">Prices calculated according to your plan</div>
                <button 
                  onClick={handleBookNow}
                  className="w-full bg-white text-teal-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Itinerary Tab */}
        {activeTab === 'itinerary' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Day-by-Day Itinerary</h2>
            <div className="space-y-8">
              {destination.itinerary.map((day, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-teal-600">
                  <div className="flex items-center mb-4">
                    <div className="bg-teal-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4">
                      {day.day}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{day.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {day.activities.map((activity, actIndex) => (
                      <li key={actIndex} className="flex items-start space-x-3">
                        <div className="bg-teal-100 rounded-full p-1 mt-1">
                          <Check className="h-3 w-3 text-teal-600" />
                        </div>
                        <span className="text-gray-700">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Photo Gallery</h2>
            
            {/* Main Image Display */}
            <div className="relative mb-8">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={destination.gallery[currentImageIndex]}
                  alt={`${destination.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-colors duration-200"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-colors duration-200"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              
              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {destination.gallery.length}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {destination.gallery.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden transition-all duration-200 ${
                    index === currentImageIndex 
                      ? 'ring-4 ring-teal-600 scale-105' 
                      : 'hover:scale-105 hover:shadow-lg'
                  }`}
                >
                  <img 
                    src={image}
                    alt={`${destination.name} thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inclusions Tab */}
        {activeTab === 'inclusions' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Package Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Inclusions */}
              <div className="bg-green-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Check className="h-6 w-6 text-green-600 mr-2" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {destination.inclusions.map((inclusion, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-green-600 rounded-full p-1 mt-1">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-gray-700">{inclusion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-red-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <X className="h-6 w-6 text-red-600 mr-2" />
                  What's Not Included
                </h3>
                <ul className="space-y-3">
                  {destination.exclusions.map((exclusion, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-red-600 rounded-full p-1 mt-1">
                        <X className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-gray-700">{exclusion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Booking CTA */}
            <div className="mt-12 bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Ready for Your {destination.shortName} Adventure?</h3>
              <p className="text-xl text-white/90 mb-6">Prices calculated according to your plan and preferences</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleBookNow}
                  className="bg-white text-teal-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  Book Now
                </button>
                <button 
                  onClick={handleBookNow}
                  className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-teal-600 transition-colors duration-200"
                >
                  Get Custom Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default DestinationDetail;