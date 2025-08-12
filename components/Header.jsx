'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [activeNav, setActiveNav] = useState('Home');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Kenai
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            {['Home', 'About'].map((item) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeNav === item
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                } group`}
                onClick={() => setActiveNav(item)}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center">
            <button className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 group">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-settings-3-line text-xl"></i>
              </div>
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-8 opacity-0 group-hover:opacity-100"></span>
              <div className="absolute inset-0 rounded-full bg-blue-100 scale-0 transition-transform duration-300 group-hover:scale-110 opacity-0 group-hover:opacity-20"></div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
