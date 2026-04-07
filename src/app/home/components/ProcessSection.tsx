'use client';

import React, { useEffect, useRef } from 'react';

const ISRCrossSectionSVG: React.FC = () => (
  <svg viewBox="0 0 440 520" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-lg mx-auto">
    {/* Sky / surface layer */}
    <rect x="0" y="0" width="440" height="80" fill="#F8FAFC" rx="4" />
    <text x="20" y="28" fill="#1E293B" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500" opacity="0.6">SURFACE</text>

    {/* Grass texture */}
    {[30, 60, 90, 120, 160, 200, 240, 280, 320, 360, 400].map((x, i) => (
      <line key={i} x1={x} y1="80" x2={x + 6} y2="68" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
    ))}

    {/* Wellhead steel dots */}
    <circle cx="180" cy="78" r="5" fill="#1E293B" />
    <circle cx="260" cy="78" r="5" fill="#1E293B" />
    <rect x="178" y="78" width="4" height="30" fill="#1E293B" />
    <rect x="258" y="78" width="4" height="30" fill="#1E293B" />

    {/* Overburden layer */}
    <rect x="0" y="80" width="440" height="100" fill="#F59E0B" opacity="0.15" />
    <text x="20" y="136" fill="#1E293B" fontSize="10" fontFamily="Inter, sans-serif" opacity="0.5">Overburden (300 ft)</text>

    {/* Confining layer */}
    <rect x="0" y="180" width="440" height="20" fill="#F59E0B" opacity="0.35" />
    <text x="20" y="194" fill="#1E293B" fontSize="9" fontFamily="Inter, sans-serif" opacity="0.6">Confining Layer</text>

    {/* Resource-bearing sandstone aquifer */}
    <rect x="0" y="200" width="440" height="140" fill="#F59E0B" opacity="0.22" />
    <text x="20" y="226" fill="#1E293B" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600" opacity="0.75">Resource-Bearing Sandstone Aquifer</text>

    {/* Resource deposits */}
    {[
      [80, 260], [120, 280], [155, 255], [200, 275], [235, 258],
      [270, 280], [310, 260], [350, 275], [385, 258],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="6" fill="#F59E0B" opacity="0.7" />
    ))}
    <text x="20" y="310" fill="#F59E0B" fontSize="9" fontFamily="Inter, sans-serif" opacity="0.8">● Resource zones</text>

    {/* Lower confining layer */}
    <rect x="0" y="340" width="440" height="20" fill="#F59E0B" opacity="0.35" />
    <text x="20" y="354" fill="#1E293B" fontSize="9" fontFamily="Inter, sans-serif" opacity="0.6">Lower Confining Layer</text>

    {/* Sub-ore zone */}
    <rect x="0" y="360" width="440" height="80" fill="#1E293B" opacity="0.08" />
    <text x="20" y="400" fill="#1E293B" fontSize="10" fontFamily="Inter, sans-serif" opacity="0.4">Sub-Resource Zone</text>

    {/* Injection well (left) */}
    <line x1="180" y1="108" x2="180" y2="340" stroke="#1E293B" strokeWidth="3" strokeDasharray="6,3" opacity="0.4" />
    {/* Solution flow down */}
    <path
      className="flow-path"
      d="M180 120 C180 180 160 200 160 260 C160 300 170 320 180 340"
      stroke="#10B981"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <text x="90" y="210" fill="#10B981" fontSize="9" fontFamily="Inter, sans-serif">→ Solution</text>
    <text x="90" y="222" fill="#10B981" fontSize="9" fontFamily="Inter, sans-serif">injection</text>

    {/* Recovery well (right) */}
    <line x1="260" y1="108" x2="260" y2="340" stroke="#1E293B" strokeWidth="3" strokeDasharray="6,3" opacity="0.4" />
    {/* Resource-laden solution up */}
    <path
      className="flow-path-up"
      d="M260 340 C260 300 275 280 275 260 C275 200 265 180 260 120"
      stroke="#F59E0B"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <text x="270" y="210" fill="#F59E0B" fontSize="9" fontFamily="Inter, sans-serif">↑ Resource</text>
    <text x="270" y="222" fill="#F59E0B" fontSize="9" fontFamily="Inter, sans-serif">solution</text>

    {/* Labels */}
    <rect x="140" y="62" width="28" height="14" rx="3" fill="#1E293B" />
    <text x="154" y="72" fill="#F8FAFC" fontSize="8" fontFamily="Inter" textAnchor="middle">INJ</text>
    <rect x="222" y="62" width="28" height="14" rx="3" fill="#F59E0B" />
    <text x="236" y="72" fill="#1E293B" fontSize="8" fontFamily="Inter" textAnchor="middle">REC</text>

    {/* Processing plant arrow */}
    <path d="M280 90 L340 90 L340 60 L380 60" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.6" />
    <text x="342" y="50" fill="#F59E0B" fontSize="9" fontFamily="Inter, sans-serif">Processing</text>
    <text x="342" y="62" fill="#F59E0B" fontSize="9" fontFamily="Inter, sans-serif">→ Refined product</text>

    {/* Depth scale */}
    <line x1="420" y1="80" x2="420" y2="440" stroke="#F59E0B" strokeWidth="1" opacity="0.3" />
    <text x="425" y="85" fill="#F59E0B" fontSize="8" fontFamily="Inter" opacity="0.6">0 ft</text>
    <text x="425" y="205" fill="#F59E0B" fontSize="8" fontFamily="Inter" opacity="0.6">300</text>
    <text x="425" y="345" fill="#F59E0B" fontSize="8" fontFamily="Inter" opacity="0.6">600</text>
  </svg>
);

const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="technology" ref={sectionRef} className="section-slate py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="reveal mb-16 lg:mb-20">
          <p
            className="text-section-label font-medium uppercase tracking-widest mb-4"
            style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.68rem', letterSpacing: '0.14em' }}
          >
            01 — The Technology
          </p>
          <h2
            className="font-serif font-light max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#F8FAFC' }}
          >
            Innovation flowing through ancient formations
          </h2>
        </div>

        {/* Zigzag Row 1: Cross-section LEFT, proof RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Cross-section animation */}
          <div className="reveal-left">
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(248,250,252,0.04)', border: '1px solid rgba(245,158,11,0.12)' }}
            >
              <ISRCrossSectionSVG />
            </div>
          </div>

          {/* Right: Environmental proof */}
          <div className="reveal-right stagger-children space-y-8">
            <div>
              <h3
                className="font-serif text-2xl font-light mb-4"
                style={{ color: '#F8FAFC', letterSpacing: '-0.01em' }}
              >
                No excavation. No waste. No surface disruption.
              </h3>
              <p className="text-base font-light leading-relaxed" style={{ color: 'rgba(248,250,252,0.65)' }}>
                Our advanced extraction process circulates specialized solutions through resource-rich geological formations. Targeted minerals dissolve and are transported to recovery wells for processing. The underground environment remains completely intact.
              </p>
            </div>

            {/* Data callouts */}
            <div className="data-callout rounded-xl p-5">
              <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: '#10B981', fontSize: '0.65rem', letterSpacing: '0.12em' }}>
                Verified Impact
              </p>
              <p className="font-serif text-3xl font-medium mb-1" style={{ color: '#F8FAFC' }}>
                0 hectares
              </p>
              <p className="text-sm" style={{ color: 'rgba(248,250,252,0.6)' }}>
                of surface land disturbed by active operations
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '±3 psi', label: 'Operating pressure — minimal environmental impact' },
                { value: '6.5–7.5 pH', label: 'Solution chemistry — within natural groundwater parameters' },
                { value: '24 mo', label: 'Average operational cycle before site restoration' },
                { value: '100%', label: 'Water resources returned to original aquifer' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4"
                  style={{ background: 'rgba(248,250,252,0.04)', border: '1px solid rgba(245,158,11,0.1)' }}
                >
                  <p className="font-serif text-xl font-medium mb-1" style={{ color: '#F59E0B' }}>
                    {stat.value}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(248,250,252,0.5)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;