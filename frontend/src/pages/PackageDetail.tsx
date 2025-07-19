import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Clock, Star, Calendar, Users, Camera, Play, ChevronLeft, ChevronRight, Check, X, Heart, Mountain, Crown, Wallet, PartyPopper } from 'lucide-react';
import { packages } from '../data/packages';
import Header from '../components/Header';
import Footer from '../components/Footer';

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

const PackageDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pkg = packages.find(p => p.id === id);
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

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Package not found</h1>
          <Link to="/" className="text-teal-600 hover:text-teal-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % pkg.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + pkg.gallery.length) % pkg.gallery.length);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'inclusions', label: 'What\'s Included' }
  ];

  const IconComponent = categoryIcons[pkg.category];
  const gradientColor = categoryColors[pkg.category];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden mt-20">
        <img 
          src={pkg.image}
          alt={pkg.name}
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
              <span>Back to Packages</span>
            </Link>
            <div className={`inline-flex items-center space-x-2 bg-gradient-to-r ${gradientColor} text-white px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              <IconComponent className="h-5 w-5" />
              <span className="capitalize">{pkg.category} Package</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{pkg.shortName}</h1>
            <div className="flex items-center justify-center space-x-6 text-lg">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>{pkg.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-amber-400 fill-current" />
                <span>{pkg.rating}</span>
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
                <h2 className="text-3xl font-bold text-gray-900 mb-4">About This Package</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {pkg.detailedDescription}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Video Section */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Experience Preview</h3>
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src={pkg.videoUrl}
                    title={`${pkg.name} Video`}
                    className="w-full h-full"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Package Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pkg.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="bg-teal-600 rounded-full p-1">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Perfect For</h3>
                <div className="flex flex-wrap gap-3">
                  {pkg.idealFor.map((ideal, index) => (
                    <span
                      key={index}
                      className={`bg-gradient-to-r ${gradientColor} text-white px-4 py-2 rounded-full text-sm font-medium`}
                    >
                      {ideal}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Package Info */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Package Information</h3>
                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-gray-700">Duration:</span>
                    <span className="ml-2 text-gray-600">{pkg.duration}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Rating:</span>
                    <span className="ml-2 text-gray-600 flex items-center">
                      <Star className="h-4 w-4 text-amber-400 fill-current mr-1" />
                      {pkg.rating}/5.0
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Category:</span>
                    <span className="ml-2 text-gray-600 capitalize">{pkg.category}</span>
                  </div>
                </div>
              </div>

              {/* Best Time to Visit */}
              <div className="bg-teal-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 text-teal-600 mr-2" />
                  Best Time to Visit
                </h3>
                <p className="text-gray-700">{pkg.bestTimeToVisit}</p>
              </div>

              {/* Book Now */}
              <div className={`bg-gradient-to-br ${gradientColor} rounded-2xl p-6 text-white`}>
                <h3 className="text-xl font-bold mb-2">Ready to Book?</h3>
                <p className="text-white/90 mb-4">Start your {pkg.shortName.toLowerCase()} adventure today!</p>
                <div className="text-lg font-medium mb-4 text-white/90">Prices calculated according to your plan</div>
                <button 
                  onClick={handleBookNow}
                  className="w-full bg-white text-gray-900 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  Book This Package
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
              {pkg.itinerary.map((day, index) => (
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
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Package Gallery</h2>
            
            {/* Main Image Display */}
            <div className="relative mb-8">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={pkg.gallery[currentImageIndex]}
                  alt={`${pkg.name} - Image ${currentImageIndex + 1}`}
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
                {currentImageIndex + 1} / {pkg.gallery.length}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {pkg.gallery.map((image, index) => (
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
                    alt={`${pkg.name} thumbnail ${index + 1}`}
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
                  {pkg.inclusions.map((inclusion, index) => (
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
                  {pkg.exclusions.map((exclusion, index) => (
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
            <div className={`mt-12 bg-gradient-to-br ${gradientColor} rounded-2xl p-8 text-center text-white`}>
              <h3 className="text-2xl font-bold mb-4">Ready for Your {pkg.shortName}?</h3>
              <p className="text-xl text-white/90 mb-6">Prices calculated according to your plan and preferences</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleBookNow}
                  className="bg-white text-gray-900 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  Book This Package
                </button>
                <button 
                  onClick={handleBookNow}
                  className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-200"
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

export default PackageDetail;