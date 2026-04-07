'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface MonitorPoint {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: 'nominal' | 'watch' | 'alert';
  trend: number[];
}

const monitorPoints: MonitorPoint[] = [
{ id: 'MW-01', label: 'Monitor Well 01', value: '0.042', unit: 'mg/L', status: 'nominal', trend: [0.038, 0.040, 0.041, 0.042, 0.041, 0.042] },
{ id: 'MW-02', label: 'Monitor Well 02', value: '0.039', unit: 'mg/L', status: 'nominal', trend: [0.041, 0.040, 0.039, 0.038, 0.039, 0.039] },
{ id: 'MW-03', label: 'Monitor Well 03', value: '0.051', unit: 'mg/L', status: 'watch', trend: [0.042, 0.044, 0.046, 0.049, 0.050, 0.051] },
{ id: 'MW-04', label: 'Monitor Well 04', value: '0.037', unit: 'mg/L', status: 'nominal', trend: [0.040, 0.038, 0.037, 0.037, 0.038, 0.037] },
{ id: 'MW-05', label: 'Monitor Well 05', value: '0.044', unit: 'mg/L', status: 'nominal', trend: [0.042, 0.043, 0.044, 0.043, 0.044, 0.044] },
{ id: 'MW-06', label: 'Monitor Well 06', value: '0.036', unit: 'mg/L', status: 'nominal', trend: [0.038, 0.037, 0.036, 0.036, 0.037, 0.036] }];


const SparkLine: React.FC<{values: number[];color: string;}> = ({ values, color }) => {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 0.001;
  const w = 80;
  const h = 28;
  const pts = values.map((v, i) => {
    const x = i / (values.length - 1) * w;
    const y = h - (v - min) / range * h;
    return `${x},${y}`;
  });

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline
        points={pts.join(' ')}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.8" />
      
    </svg>);

};

const MonitoringSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const statusColor = (s: MonitorPoint['status']) =>
  s === 'nominal' ? '#10B981' : s === 'watch' ? '#F59E0B' : '#ef4444';

  const statusLabel = (s: MonitorPoint['status']) =>
  s === 'nominal' ? 'Nominal' : s === 'watch' ? 'Watch' : 'Alert';

  return (
    <section id="monitoring" ref={sectionRef} className="section-pearl py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="reveal mb-16 lg:mb-20">
          <p
            className="text-section-label font-medium uppercase tracking-widest mb-4"
            style={{ color: 'rgba(30,41,59,0.5)', fontSize: '0.68rem', letterSpacing: '0.14em' }}>
            
            02 — Environmental Monitoring
          </p>
          <h2
            className="font-serif font-light max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#1E293B' }}>
            
            Every sensor. Every hour. Transparent.
          </h2>
        </div>

        {/* Zigzag Row 2: Satellite timelapse LEFT, dashboard RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Satellite timelapse */}
          <div className="reveal-left">
            <div className="rounded-2xl overflow-hidden relative" style={{ border: '1px solid rgba(245,158,11,0.2)' }}>
              <div className="relative h-72 lg:h-96 timelapse-shimmer">
                <AppImage
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
                  alt="Aerial view of restored natural landscape showing vegetation recovery and pristine environment"
                  fill
                  className="object-cover object-center" />
                
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(30,41,59,0.7) 100%)' }} />
                
                {/* Overlay badge */}
                <div className="absolute top-4 left-4">
                  <div
                    className="glass-slate rounded-full px-3 py-1.5 flex items-center gap-2">
                    
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
                    <span className="text-xs font-medium" style={{ color: '#F8FAFC', fontSize: '0.65rem', letterSpacing: '0.08em' }}>
                      SATELLITE · MT Region 3
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6" style={{ background: 'rgba(30,41,59,0.04)' }}>
                <p className="font-serif text-lg font-light mb-2" style={{ color: '#1E293B' }}>
                  Site MT-3 — 42 months post-restoration
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(30,41,59,0.6)' }}>
                  Native ecosystem fully re-established across 2,156 hectares. Land rehabilitation completed within 120 days of operational closure. No visible impact detectable at satellite resolution.
                </p>
                <div className="flex gap-6 mt-4">
                  {[
                  { label: 'Ecosystem health', value: '97%' },
                  { label: 'Biodiversity gain', value: '+22 spp' }].
                  map((m) =>
                  <div key={m.label}>
                      <p className="font-serif text-xl font-medium" style={{ color: '#10B981' }}>{m.value}</p>
                      <p className="text-xs" style={{ color: 'rgba(30,41,59,0.5)' }}>{m.label}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Real-time monitoring dashboard */}
          <div className="reveal-right">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: '#1E293B', border: '1px solid rgba(245,158,11,0.12)' }}>
              
              {/* Dashboard header */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: '1px solid rgba(245,158,11,0.1)' }}>
                
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full pulse-emerald"
                    style={{ background: '#10B981' }} />
                  
                  <span className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.65rem' }}>
                    Environmental Monitor · Live
                  </span>
                </div>
                <span className="text-xs" style={{ color: 'rgba(248,250,252,0.35)', fontFamily: 'monospace' }}>
                  Updated 06:14 MST
                </span>
              </div>

              {/* Regulatory baseline reference */}
              <div className="px-6 py-3" style={{ background: 'rgba(16,185,129,0.06)', borderBottom: '1px solid rgba(245,158,11,0.08)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: 'rgba(248,250,252,0.5)' }}>
                    Regulatory threshold: 0.030 mg/L
                  </span>
                  <span className="text-xs font-medium" style={{ color: '#10B981' }}>
                    All sensors below restoration baseline
                  </span>
                </div>
              </div>

              {/* Monitor well rows */}
              <div className="divide-y" style={{ borderColor: 'rgba(245,158,11,0.06)' }}>
                {monitorPoints.map((pt, i) =>
                <div
                  key={pt.id}
                  className="px-6 py-4 flex items-center justify-between"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(20px)',
                    transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`
                  }}>
                  
                    <div className="flex items-center gap-3">
                      <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: statusColor(pt.status) }} />
                    
                      <div>
                        <p className="text-xs font-medium" style={{ color: '#F8FAFC' }}>{pt.id}</p>
                        <p className="text-xs" style={{ color: 'rgba(248,250,252,0.35)' }}>{pt.label}</p>
                      </div>
                    </div>
                    <SparkLine values={pt.trend} color={statusColor(pt.status)} />
                    <div className="text-right">
                      <p
                      className="font-serif text-sm font-medium"
                      style={{ color: statusColor(pt.status) }}>
                      
                        {pt.value}
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(248,250,252,0.35)' }}>{pt.unit}</p>
                    </div>
                    <div
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${statusColor(pt.status)}18`,
                      color: statusColor(pt.status),
                      fontSize: '0.6rem',
                      letterSpacing: '0.06em'
                    }}>
                    
                      {statusLabel(pt.status)}
                    </div>
                  </div>
                )}
              </div>

              {/* Dashboard footer */}
              <div className="px-6 py-4" style={{ borderTop: '1px solid rgba(245,158,11,0.08)' }}>
                <p className="text-xs" style={{ color: 'rgba(248,250,252,0.35)' }}>
                  Data transmitted via secure telemetry every hour. Full quarterly compliance reports filed with regulatory authorities. Historical dataset available for public review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default MonitoringSection;