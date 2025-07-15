import React from 'react';
import toast from 'react-hot-toast';
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle, Facebook, Info } from 'lucide-react';

const Contact = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '9933227752'; // Replace with actual WhatsApp number
    const message = encodeURIComponent('Hi! I am interested in Andaman & Nicobar Islands tour packages. Please provide more details.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleFacebookClick = () => {
    const facebookPageUrl = 'https://www.facebook.com/probhas.bepari'; // Replace with actual Facebook page URL
    window.open(facebookPageUrl, '_blank');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast('📱 We\'re taking bookings through WhatsApp,Facebook and Email! Use the buttons above to contact us directly.', {
      duration: 5000,
      style: {
        background: 'linear-gradient(135deg, #0f766e 0%, #0891b2 100%)',
        color: '#fff',
        padding: '20px',
        borderRadius: '16px',
        fontSize: '16px',
        fontWeight: '600',
        maxWidth: '500px',
        textAlign: 'center',
      },
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-teal-600 to-cyan-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready for Your Island Adventure?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Let's plan your perfect Andaman & Nicobar Islands getaway. Contact us for a personalized island experience.
          </p>
        </div>

        {/* Contact Buttons - Moved to Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
          <button
            onClick={handleWhatsAppClick}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-6 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <MessageCircle className="h-8 w-8" />
            <div className="text-left">
              <div className="text-lg font-bold">Chat on WhatsApp</div>
              <div className="text-sm text-green-100">Get instant responses!</div>
            </div>
          </button>
          
          <button
            onClick={handleFacebookClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <Facebook className="h-8 w-8" />
            <div className="text-left">
              <div className="text-lg font-bold">Follow on Facebook</div>
              <div className="text-sm text-blue-100">Stay updated with us!</div>
            </div>
          </button>
          
          <button
            onClick={() => window.location.href = 'mailto:andamandeeptravel@gmail.com?subject=Andaman Island Tour Inquiry&body=Hi! I am interested in Andaman & Nicobar Islands tour packages. Please provide more details about your services and pricing.'}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-6 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            <Mail className="h-8 w-8" />
            <div className="text-left">
              <div className="text-lg font-bold">Send us an Email</div>
              <div className="text-sm text-red-100">Quick responses!</div>
            </div>
          </button>
        </div>

        {/* Booking Notice */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Info className="h-6 w-6 text-amber-300 mr-2" />
              <span className="text-lg font-semibold text-amber-100">Important Notice</span>
            </div>
            <p className="text-white/90 text-lg leading-relaxed">
              Currently we are taking bookings only via <span className="font-bold text-amber-200">WhatsApp</span>,<span className="font-bold text-amber-200">Facebook</span> and <span className="font-bold text-amber-200">Email</span>. 
              Bookings through our website will be available soon!
            </p> 
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 rounded-full p-3">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Call Us</h3>
                <p className="text-white/80">+91 9933227752</p>
                <p className="text-white/80">+91 9474203504</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-white/20 rounded-full p-3">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Email Us</h3>
                <p className="text-white/80">andamandeeptravel@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-white/20 rounded-full p-3">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Visit Us</h3>
                <p className="text-white/80">Bathu Basti, C.A.R.I. road, Andaman and Nicobar Islands, Sri Vijaypuram, India, 744105</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-white/20 rounded-full p-3">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Office Hours</h3>
                <p className="text-white/80">Mon-Sat: 9AM-8PM, Sun: 10AM-6PM</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Get Your Island Package Quote</h3>
            
            <form className="space-y-6" onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="">Select Island Package</option>
                  <option value="havelock">Havelock Island</option>
                  <option value="neil">Neil Island</option>
                  <option value="portblair">Port Blair</option>
                  <option value="combo">Multi-Island Combo</option>
                </select>
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              <textarea
                rows={4}
                placeholder="Tell us about your dream island vacation (water sports, diving, beaches, etc.)"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
              >
                <span>Get My Island Package Quote</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;