
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TeamSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.fromTo(sectionRef.current?.children || [], 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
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

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Founder & CEO",
      bio: "Former Stanford professor with 15 years in educational technology",
      image: "https://readdy.ai/api/search-image?query=professional%20asian%20female%20executive%20portrait%2C%20confident%20smile%2C%20business%20attire%2C%20clean%20background%2C%20leadership%20presence%2C%20modern%20professional%20headshot&width=300&height=300&seq=team1&orientation=squarish"
    },
    {
      name: "Michael Rodriguez",
      role: "CTO",
      bio: "MIT graduate, previously led engineering teams at major tech companies",
      image: "https://readdy.ai/api/search-image?query=professional%20hispanic%20male%20tech%20executive%20portrait%2C%20friendly%20expression%2C%20modern%20business%20casual%2C%20clean%20background%2C%20confident%20appearance&width=300&height=300&seq=team2&orientation=squarish"
    },
    {
      name: "Emily Johnson",
      role: "Head of Community",
      bio: "Oxford alumna passionate about student engagement and community building",
      image: "https://readdy.ai/api/search-image?query=professional%20caucasian%20female%20community%20manager%20portrait%2C%20warm%20smile%2C%20approachable%20appearance%2C%20business%20casual%20attire%2C%20clean%20background&width=300&height=300&seq=team3&orientation=squarish"
    },
    {
      name: "David Kim",
      role: "Lead Designer",
      bio: "Award-winning UX designer focused on creating intuitive learning experiences",
      image: "https://readdy.ai/api/search-image?query=professional%20asian%20male%20designer%20portrait%2C%20creative%20appearance%2C%20modern%20casual%20style%2C%20clean%20background%2C%20innovative%20designer%20look&width=300&height=300&seq=team4&orientation=squarish"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate educators, technologists, and innovators working together to revolutionize how students learn and connect.
          </p>
        </div>

        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                
                <div className="flex space-x-3 mt-4">
                  <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                    <i className="ri-linkedin-fill text-sm"></i>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                    <i className="ri-twitter-x-fill text-sm"></i>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                    <i className="ri-mail-fill text-sm"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
