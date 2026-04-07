'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <AppLogo
              size={32}
              iconName="BeakerIcon"
              text="CoreStream"
              className="text-pearl-DEFAULT"
            />
            <span
              className="font-serif text-xl font-medium tracking-tight text-pearl-DEFAULT"
              style={{ color: scrolled ? '#F8FAFC' : '#F8FAFC' }}
            >
              CoreStream
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Technology', 'Monitoring', 'Compliance', 'Partners'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium tracking-wide transition-colors duration-200"
                style={{ color: 'rgba(248,250,252,0.75)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#F8FAFC')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(248,250,252,0.75)')}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <a
              href="#supply-deck"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium cta-primary"
            >
              Request Information
            </a>
            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-pearl-DEFAULT"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                <rect width="22" height="2" rx="1" fill="#F8FAFC" />
                <rect y="7" width="16" height="2" rx="1" fill="#F8FAFC" />
                <rect y="14" width="22" height="2" rx="1" fill="#F8FAFC" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden glass-slate rounded-2xl mb-4 p-6">
            <nav className="flex flex-col gap-4">
              {['Technology', 'Monitoring', 'Compliance', 'Partners'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-pearl-DEFAULT"
                  style={{ color: '#F8FAFC' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="#supply-deck"
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium cta-primary"
                onClick={() => setMenuOpen(false)}
              >
                Request Information
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;