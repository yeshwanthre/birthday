
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactInfo() {
  const infoRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.fromTo(infoRef.current, 
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  const contactMethods = [
    {
      icon: 'ri-mail-line',
      title: 'Email Support',
      description: 'Get help with your account',
      contact: 'support@studyshare.com',
      action: 'mailto:support@studyshare.com'
    },
    {
      icon: 'ri-phone-line',
      title: 'Phone Support',
      description: '24/7 customer service',
      contact: '+1 (555) 123-4567',
      action: 'tel:+15551234567'
    },
    {
      icon: 'ri-chat-3-line',
      title: 'Live Chat',
      description: 'Instant help and answers',
      contact: 'Available 24/7',
      action: '#'
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: 'ri-twitter-x-fill', href: '#', color: 'hover:text-blue-400' },
    { name: 'Facebook', icon: 'ri-facebook-fill', href: '#', color: 'hover:text-blue-600' },
    { name: 'Instagram', icon: 'ri-instagram-fill', href: '#', color: 'hover:text-pink-500' },
    { name: 'LinkedIn', icon: 'ri-linkedin-fill', href: '#', color: 'hover:text-blue-700' },
    { name: 'Discord', icon: 'ri-discord-fill', href: '#', color: 'hover:text-purple-500' }
  ];

  return (
    <div ref={infoRef}>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Other Ways to Reach Us</h2>
      
      <div className="space-y-6 mb-12">
        {contactMethods.map((method, index) => (
          <a
            key={index}
            href={method.action}
            className="block bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <i className={`${method.icon} text-xl text-blue-600`}></i>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {method.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{method.description}</p>
                <p className="text-blue-600 font-medium">{method.contact}</p>
              </div>
              <i className="ri-arrow-right-line text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200"></i>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Visit Our Office</h3>
        <div className="space-y-2 text-gray-700 mb-4">
          <p className="flex items-center">
            <i className="ri-map-pin-line mr-3 text-blue-600"></i>
            123 Innovation Drive, Tech Valley, CA 94025
          </p>
          <p className="flex items-center">
            <i className="ri-time-line mr-3 text-blue-600"></i>
            Monday - Friday: 9:00 AM - 6:00 PM PST
          </p>
        </div>
        
        <div className="mt-4 rounded-xl overflow-hidden h-48">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639!2d-122.084!3d37.421999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fbb2b0b2b2b2b%3A0x123456789abcdef!2sGoogleplex!5e0!3m2!1sen!2sus!4v1234567890123"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Follow Us</h3>
        <p className="text-gray-600 mb-6">
          Stay updated with the latest news, features, and community highlights.
        </p>
        
        <div className="flex space-x-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className={`w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 ${social.color} hover:bg-white hover:shadow-lg transition-all duration-200 group`}
              aria-label={social.name}
            >
              <i className={`${social.icon} text-xl group-hover:scale-110 transition-transform duration-200`}></i>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
