'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Full-bleed panoramic image */}
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop"
          alt="Vast mountain landscape with pristine wilderness under clear sky"
          fill
          priority
          className="object-cover object-center" />
        
        {/* Atmospheric gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background:
            'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.3) 40%, rgba(15,23,42,0.7) 100%)'
          }} />
        
        {/* Bottom fade for transition */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{
            background: 'linear-gradient(to bottom, transparent, #1E293B)'
          }} />
        
      </div>

      {/* Monitoring points — subtle indicators in landscape */}
      <div className="absolute inset-0 pointer-events-none">
        {[
        { top: '54%', left: '28%' },
        { top: '57%', left: '43%' },
        { top: '51%', left: '61%' },
        { top: '59%', left: '72%' },
        { top: '48%', left: '55%' }].
        map((pos, i) =>
        <div
          key={i}
          className="absolute"
          style={{ top: pos.top, left: pos.left }}>
          
            <div
            className="monitoring-dot w-2 h-2 rounded-full"
            style={{
              background: '#10B981',
              animationDelay: `${i * 0.6}s`,
              boxShadow: '0 0 6px rgba(16,185,129,0.8)'
            }} />
          
          </div>
        )}
      </div>

      {/* Data overlay — fades in at 2s */}
      <div className="hero-data-overlay absolute top-24 right-6 lg:right-12 max-w-xs w-full">
        <div className="glass-slate rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-2 h-2 rounded-full pulse-emerald"
              style={{ background: '#10B981' }} />
            
            <span
              className="text-section-label font-medium uppercase tracking-widest"
              style={{ color: 'rgba(245,158,11,0.8)', fontSize: '0.65rem' }}>
              
              Live Operations · Region MT-3
            </span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs font-medium" style={{ color: 'rgba(248,250,252,0.6)' }}>
                  Area Preserved
                </span>
                <span className="text-xs font-medium" style={{ color: '#10B981' }}>▲ active</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl font-medium" style={{ color: '#F8FAFC' }}>
                  2,156
                </span>
                <span className="text-sm" style={{ color: 'rgba(248,250,252,0.55)' }}>hectares protected</span>
              </div>
            </div>
            <div className="border-t" style={{ borderColor: 'rgba(245,158,11,0.15)' }} />
            <div>
              <span className="text-xs font-medium" style={{ color: 'rgba(248,250,252,0.6)' }}>
                Environmental Score
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif text-2xl font-medium" style={{ color: '#F8FAFC' }}>
                  96.8
                </span>
                <span className="text-sm" style={{ color: '#10B981' }}>/ 100 — excellent</span>
              </div>
            </div>
            <div className="border-t" style={{ borderColor: 'rgba(245,158,11,0.15)' }} />
            <div>
              <span className="text-xs font-medium" style={{ color: 'rgba(248,250,252,0.6)' }}>
                Current Output
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif text-2xl font-medium" style={{ color: '#F8FAFC' }}>
                  850K
                </span>
                <span className="text-sm" style={{ color: 'rgba(248,250,252,0.55)' }}>tons / year</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero headline — arrives last */}
      <div className="hero-headline absolute bottom-28 left-0 right-0 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-5"
            style={{ color: 'rgba(245,158,11,0.85)', letterSpacing: '0.14em' }}>
            
            Advanced Extraction · Montana Territory
          </p>
          <h1
            className="font-serif font-light max-w-3xl"
            style={{
              fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              color: '#F8FAFC'
            }}>
            
            Resources from below.
            <br />
            Nature above.
            <br />
            <em style={{ color: '#F59E0B' }}>Both thriving.</em>
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="#supply-deck"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium cta-primary">
              
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#technology"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium cta-secondary"
              style={{ borderColor: 'rgba(248,250,252,0.35)', color: '#F8FAFC' }}>
              
              Our Technology
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" /><path d="m5 12 7 7 7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(248,250,252,0.45)', fontSize: '0.6rem' }}>
          Discover more
        </span>
        <div
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(245,158,11,0.5), transparent)'
          }} />
        
      </div>
    </section>);

};

export default HeroSection;