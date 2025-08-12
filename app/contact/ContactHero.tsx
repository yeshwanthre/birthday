
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ContactHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20communication%20concept%20with%20students%20using%20laptops%20and%20phones%2C%20bright%20clean%20office%20environment%2C%20collaborative%20workspace%2C%20people%20connecting%20digitally%2C%20professional%20communication%20setting%2C%20minimal%20clean%20background&width=1920&height=600&seq=contacthero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-white/85"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Get In
          <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Touch
          </span>
        </h1>
        
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Have questions, suggestions, or need support? We'd love to hear from you. 
          Our team is here to help you make the most of your StudyShare experience.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-12">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg min-w-48">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-customer-service-2-line text-xl text-blue-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
            <p className="text-sm text-gray-600">Always here to help</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg min-w-48">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-rocket-line text-xl text-green-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Quick Response</h3>
            <p className="text-sm text-gray-600">Within 24 hours</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg min-w-48">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="ri-shield-check-line text-xl text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
            <p className="text-sm text-gray-600">Your data is protected</p>
          </div>
        </div>
      </div>
    </section>
  );
}
