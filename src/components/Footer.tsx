import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: '#0F2219',
        borderColor: 'rgba(196,169,106,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8">
          {/* Logo + links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <a href="#" className="flex items-center gap-2">
              <AppLogo size={28} iconName="BeakerIcon" text="Vein" />
              <span className="font-serif text-lg font-medium" style={{ color: '#E8E4DB' }}>
                Vein
              </span>
            </a>
            <nav className="flex items-center gap-6">
              {[
                { label: 'Process', href: '#process' },
                { label: 'Monitoring', href: '#monitoring' },
                { label: 'Compliance', href: '#compliance' },
                { label: 'Privacy', href: '#' },
                { label: 'Terms', href: '#' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: 'rgba(196,169,106,0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#C4A96A')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(196,169,106,0.6)')}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social + copyright */}
          <div className="flex items-center gap-5">
            {/* LinkedIn */}
            <a
              href="#"
              className="transition-colors duration-200"
              style={{ color: 'rgba(196,169,106,0.5)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#C4A96A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(196,169,106,0.5)')}
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect width="4" height="12" x="2" y="9"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <span className="text-xs font-medium" style={{ color: 'rgba(196,169,106,0.35)' }}>
              © 2026 Vein Resources Inc.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;