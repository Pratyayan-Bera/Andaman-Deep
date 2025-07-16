import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Star, Quote, Play, ChevronLeft, ChevronRight, Camera, Video, MessageSquare, Send, User } from 'lucide-react';

const ownerGallery = [
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692706/customers1_vjydfd.jpg',
    caption: 'Our founder with happy travelers at Radhanagar Beach'
  },
  {
    type: 'video',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692700/customers4_twz4ql.jpg',
    caption: 'Our happy customers enjoying meal',
    videoUrl: 'https://res.cloudinary.com/dnkanjycm/video/upload/v1752692725/customers5_te50my.mp4'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692698/customers6_l8jut6.jpg',
    caption: 'Moments of our customers in cellular jail'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692703/customers2_ikgi48.jpg',
    caption: 'Moments of our customers in cellular jail'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692694/customers10_zfv4v6.jpg',
    caption: 'Celebrating successful island adventures'
  },
  // {
  //   type: 'video',
  //   url: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   caption: 'Behind the scenes of our island tours',
  //   videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  // },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692695/customers11_vr3hre.jpg',
    caption: 'Creating memories at Neil Island'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692700/customers7_v7htuy.jpg',
    caption: 'Celebrating successful island adventures'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692697/customers8_xmxqpx.jpg',
    caption: 'Celebrating successful island adventures'
  },
  {
    type: 'image',
    url: 'https://res.cloudinary.com/dnkanjycm/image/upload/v1752692697/customers9_mjscsg.jpg',
    caption: 'Celebrating successful island adventures'
  },
  
];

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    text: 'Deep Tour and Travels made our Andaman honeymoon absolutely magical! The underwater sea walk at Elephant Beach and the sunset at Radhanagar Beach were unforgettable. The owner personally ensured everything was perfect!',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '2 weeks ago'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    location: 'Delhi, India',
    rating: 5,
    text: 'The scuba diving experience at Havelock was incredible! The team arranged everything perfectly - from accommodation to diving certification. The coral reefs are breathtaking! Highly recommend their personalized service.',
    image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '1 month ago'
  },
  {
    id: 3,
    name: 'Anita Patel',
    location: 'Ahmedabad, India',
    rating: 5,
    text: 'Traveling solo to Andaman felt completely safe with Deep Tour and Travels. The Cellular Jail light show and Neil Island\'s natural bridge were highlights. The owner\'s attention to detail is remarkable!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '3 weeks ago'
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Jaipur, India',
    rating: 5,
    text: 'Best island experience ever! The water sports at Elephant Beach and the mangrove kayaking were amazing. The team\'s local knowledge made all the difference. Will definitely book again!',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '1 week ago'
  },
  {
    id: 5,
    name: 'Meera Reddy',
    location: 'Hyderabad, India',
    rating: 5,
    text: 'The family package was perfectly planned! Kids loved the glass bottom boat rides and we adults enjoyed the peaceful beaches. Professional service with a personal touch. Exceeded all expectations!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '2 months ago'
  },
  {
    id: 6,
    name: 'Arjun Nair',
    location: 'Kochi, India',
    rating: 5,
    text: 'Photography tour was exceptional! Got amazing shots of sunrise at Kalapathar Beach and underwater coral life. The owner\'s passion for the islands is infectious. Truly memorable experience!',
    image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: '3 weeks ago'
  }
];

const Testimonials = () => {
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    location: '',
    rating: 5,
    feedback: ''
  });

  const nextGalleryItem = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % ownerGallery.length);
  };

  const prevGalleryItem = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + ownerGallery.length) % ownerGallery.length);
  };

  const handleVideoPlay = (videoUrl: string) => {
    setCurrentVideoUrl(videoUrl);
    setShowVideoModal(true);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you for your feedback! We\'ll review it and get back to you soon.', {
      duration: 4000,
      style: {
        background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
        color: '#fff',
        padding: '20px',
        borderRadius: '16px',
        fontSize: '16px',
        fontWeight: '600',
      },
    });
    setFeedbackData({ name: '', location: '', rating: 5, feedback: '' });
    setShowFeedbackForm(false);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Island Family
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the magic through our lens and hear from thousands of travelers who've created unforgettable memories with us
          </p>
        </div>

        {/* Owner Gallery Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Moments & Experiences with Our Team
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get a glimpse of the incredible experiences we create and the personal touch that makes every journey special
            </p>
          </div>

          {/* Main Gallery Display */}
          <div className="relative mb-8">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-teal-100 to-cyan-100">
              {ownerGallery[currentGalleryIndex].type === 'image' ? (
                <img 
                  src={ownerGallery[currentGalleryIndex].url}
                  alt={ownerGallery[currentGalleryIndex].caption}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  <img 
                    src={ownerGallery[currentGalleryIndex].url}
                    alt={ownerGallery[currentGalleryIndex].caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button
                      onClick={() => handleVideoPlay(ownerGallery[currentGalleryIndex].videoUrl!)}
                      className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-6 transition-all duration-300 transform hover:scale-110"
                    >
                      <Play className="h-12 w-12 text-white ml-1" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Video className="h-4 w-4" />
                    <span>Video</span>
                  </div>
                </div>
              )}
              
              {/* Navigation Arrows */}
              <button
                onClick={prevGalleryItem}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-all duration-300"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextGalleryItem}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-all duration-300"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="text-white text-lg font-medium">{ownerGallery[currentGalleryIndex].caption}</p>
              </div>

              {/* Counter */}
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentGalleryIndex + 1} / {ownerGallery.length}
              </div>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {ownerGallery.map((item, index) => (
              <button
                key={index}
                onClick={() => setCurrentGalleryIndex(index)}
                className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-300 ${
                  index === currentGalleryIndex 
                    ? 'ring-4 ring-teal-600 scale-105' 
                    : 'hover:scale-105 hover:shadow-lg'
                }`}
              >
                <img 
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                )}
                {item.type === 'video' && (
                  <div className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded text-xs">
                    <Video className="h-3 w-3" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Island Travelers Say
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Real experiences from real travelers who've explored the Andaman & Nicobar Islands with us
            </p>
            
            {/* Add Feedback Button */}
            <button
              onClick={() => setShowFeedbackForm(true)}
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2 mx-auto"
            >
              <MessageSquare className="h-5 w-5" />
              <span>Share Your Experience</span>
            </button>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <Quote className="h-8 w-8 text-teal-600 mb-4" />
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 line-clamp-4">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-600 text-sm">{testimonial.location}</div>
                    </div>
                  </div>
                  <div className="text-gray-500 text-sm">{testimonial.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {showVideoModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full">
              <div className="aspect-video">
                <iframe
                  src={currentVideoUrl}
                  title="Experience Video"
                  className="w-full h-full"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4 text-right">
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Form Modal */}
        {showFeedbackForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Share Your Experience</h3>
              
              <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={feedbackData.name}
                    onChange={(e) => setFeedbackData({...feedbackData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    required
                    value={feedbackData.location}
                    onChange={(e) => setFeedbackData({...feedbackData, location: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedbackData({...feedbackData, rating: star})}
                        className="focus:outline-none"
                      >
                        <Star 
                          className={`h-8 w-8 ${
                            star <= feedbackData.rating 
                              ? 'text-amber-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Experience</label>
                  <textarea
                    required
                    rows={4}
                    value={feedbackData.feedback}
                    onChange={(e) => setFeedbackData({...feedbackData, feedback: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                    placeholder="Tell us about your amazing island experience..."
                  ></textarea>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;