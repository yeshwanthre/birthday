'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef(null);
  const socialIconsRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const footer = footerRef.current;
      const socialIcons = socialIconsRef.current;

      gsap.fromTo(
        footer,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(
        socialIcons?.children || [],
        { opacity: 0, x: 50, y: 50 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: footer,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  const socialLinks = [
    { name: 'Facebook', icon: 'ri-facebook-fill', href: '#', color: 'hover:text-blue-500' },
    { name: 'Twitter', icon: 'ri-twitter-x-fill', href: '#', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: 'ri-instagram-fill', href: '#', color: 'hover:text-pink-500' },
    { name: 'LinkedIn', icon: 'ri-linkedin-fill', href: '#', color: 'hover:text-blue-600' },
    { name: 'Discord', icon: 'ri-discord-fill', href: '#', color: 'hover:text-purple-500' },
    { name: 'GitHub', icon: 'ri-github-fill', href: '#', color: 'hover:text-gray-800' }
  ];

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-red-500 text-white py-16 mt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-red-500/90"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 font-[Pacifico]">Kenai</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            One team. One vision. Infinite possibilities.
          </p>

          <div ref={socialIconsRef} className="flex justify-center space-x-6 mb-12">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white ${social.color} transition-all duration-300 hover:bg-white/30 hover:scale-110 hover:shadow-lg group`}
                aria-label={social.name}
              >
                <i className={`${social.icon} text-xl group-hover:scale-110 transition-transform duration-200`}></i>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Report Issue</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Feedback</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">DMCA</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <p className="text-white/70 text-sm">
              © 2024 Kenai. All rights reserved. Built with ❤️ by our team, for our team.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </footer>
  );
}
