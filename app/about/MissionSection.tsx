
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MissionSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.fromTo(sectionRef.current, 
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Vision
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Dedicated to the highest standards of delivery and setting new benchmarks, 
              Kenai offers a full range of consulting services for the Oracle community, 
              including implementation, upgrade support, managed services, project management and digital transformation.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              We’re not just building software – we’re cultivating a workplace 
              where people grow together, share knowledge openly, and celebrate every success as a team.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Knowledge Sharing</h3>
                  <p className="text-gray-600">Facilitate seamless exchange of insights and resources</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-purple-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Global Connection</h3>
                  <p className="text-gray-600">Connect IT experts from diverse backgrounds and comapnies worldwide</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-green-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Collaborative working</h3>
                  <p className="text-gray-600">Foster collaborative working environments and peer-to-peer support</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=diverse%20group%20of%20students%20working%20together%20on%20laptops%20in%20modern%20library%20setting%2C%20collaborative%20learning%20environment%2C%20bright%20natural%20lighting%2C%20academic%20books%20and%20technology%2C%20inspiring%20educational%20atmosphere%2C%20clean%20modern%20design&width=600&height=400&seq=mission&orientation=landscape"
              alt="Students collaborating"
              className="rounded-2xl shadow-2xl object-cover object-top w-full h-96"
            />
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
              <h4 className="font-bold text-lg mb-2">Join the Movement</h4>
              <p className="text-sm opacity-90">Be part of the future through technology and innovation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
