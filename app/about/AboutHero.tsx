
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function AboutHero() {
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
      className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20university%20campus%20with%20students%20collaborating%20outdoors%2C%20bright%20natural%20lighting%2C%20diverse%20group%20of%20students%20studying%20together%2C%20books%20and%20laptops%2C%20academic%20atmosphere%2C%20clean%20minimal%20background%2C%20inspiring%20educational%20environment&width=1920&height=1080&seq=abouthero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-white/80"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          About
          <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Kenai
          </span>
        </h1>
        
        <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          We’re creating a connected workspace where knowledge flows freely 
          ideas come to life, and every voice contributes to a shared vision.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-group-line text-2xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">50+ Employees</h3>
            <p className="text-gray-600">Active participation in work</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-article-line text-2xl text-purple-600"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">100+ Posts</h3>
            <p className="text-gray-600">Knowledge shared across all disciplines</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-global-line text-2xl text-green-600"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">150+ Countries</h3>
            <p className="text-gray-600">Global community of knowledge seekers</p>
          </div>
        </div>
      </div>
    </section>
  );
}
