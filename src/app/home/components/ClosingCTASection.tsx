'use client';

import React, { useEffect, useRef } from 'react';

const ClosingCTASection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 lg:py-40 overflow-hidden"
      style={{ background: '#0F172A' }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div className="reveal">
          <p
            className="text-section-label font-medium uppercase tracking-widest mb-8"
            style={{ color: 'rgba(245,158,11,0.5)', fontSize: '0.68rem', letterSpacing: '0.14em' }}
          >
            CoreStream Technologies · Montana Operations
          </p>
          <h2
            className="font-serif font-light mb-6"
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              color: '#F8FAFC',
            }}
          >
            The environment remains
            <br />
            <em style={{ color: '#F59E0B' }}>untouched.</em>
          </h2>
          <p
            className="text-base font-light leading-relaxed max-w-xl mx-auto mb-12"
            style={{ color: 'rgba(248,250,252,0.55)' }}
          >
            That is the standard we hold ourselves to — and the data we publish quarterly proves it. If you are seeking resource supply for the 2027–2032 window, we have capacity to discuss.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#partners"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium cta-primary"
            >
              Request Information Package
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-medium"
              style={{ border: '1.5px solid rgba(245,158,11,0.25)', color: 'rgba(248,250,252,0.7)' }}
            >
              Download Environmental Report
            </a>
          </div>

          {/* Trust signals */}
          <div
            className="mt-16 pt-10 grid grid-cols-2 sm:grid-cols-4 gap-6"
            style={{ borderTop: '1px solid rgba(245,158,11,0.1)' }}
          >
            {[
              { value: '7 yrs', label: 'Operating record' },
              { value: '0', label: 'Regulatory violations' },
              { value: '2,156', label: 'Hectares restored' },
              { value: '450K', label: 'Metric tons capacity / yr' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="font-serif font-medium mb-1"
                  style={{ fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', color: '#F59E0B', lineHeight: 1 }}
                >
                  {stat.value}
                </p>
                <p className="text-xs" style={{ color: 'rgba(248,250,252,0.4)' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingCTASection;