'use client';

import React, { useEffect, useRef } from 'react';

interface TimelineEvent {
  date: string;
  agency: string;
  event: string;
  type: 'approval' | 'milestone' | 'ongoing';
}

const timelineEvents: TimelineEvent[] = [
  { date: 'Mar 2019', agency: 'NRC', event: 'Operating License CSA-2840 issued', type: 'approval' },
  { date: 'Aug 2019', agency: 'Montana DEQ', event: 'Class III UIC permit granted for site MT-3', type: 'approval' },
  { date: 'Jan 2020', agency: 'EPA', event: 'Baseline environmental characterization approved', type: 'milestone' },
  { date: 'Jun 2020', agency: 'NRC', event: 'First production authorization — full compliance', type: 'approval' },
  { date: 'Q1–Q4 2021–26', agency: 'NRC + DEQ', event: 'Quarterly inspection — zero violations', type: 'ongoing' },
  { date: 'Nov 2023', agency: 'Montana DEQ', event: 'Restoration Phase 1 approved — 1,156 hectares', type: 'approval' },
  { date: 'Sep 2025', agency: 'EPA', event: 'Environmental restoration to baseline confirmed — MW-01 through MW-04', type: 'milestone' },
  { date: 'Feb 2027', agency: 'NRC', event: 'License renewal application submitted — under review', type: 'ongoing' },
];

const typeColor = (t: TimelineEvent['type']) =>
  t === 'approval' ? '#10B981' : t === 'milestone' ? '#F59E0B' : 'rgba(248,250,252,0.5)';

const ComplianceSection: React.FC = () => {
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
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="compliance" ref={sectionRef} className="section-slate py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="reveal mb-16 lg:mb-20">
          <p
            className="text-section-label font-medium uppercase tracking-widest mb-4"
            style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.68rem', letterSpacing: '0.14em' }}
          >
            03 — Compliance Record
          </p>
          <h2
            className="font-serif font-light max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#F8FAFC' }}
          >
            Seven years. Perfect compliance.
          </h2>
        </div>

        {/* Zigzag Row 3: Compliance timeline RIGHT, Restoration stats LEFT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Restoration proof stats */}
          <div className="reveal-left space-y-6 order-2 lg:order-1">
            <div>
              <h3
                className="font-serif text-2xl font-light mb-4"
                style={{ color: '#F8FAFC', letterSpacing: '-0.01em' }}
              >
                Restoration is guaranteed, not optional.
              </h3>
              <p className="text-base font-light leading-relaxed" style={{ color: 'rgba(248,250,252,0.65)' }}>
                Our reclamation bond covers 100% of restoration costs, held in government securities. Environmental targets are embedded in our operating license — not voluntary commitments. We publish quarterly progress against all requirements.
              </p>
            </div>

            {/* Large stat */}
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(248,250,252,0.04)', border: '1px solid rgba(245,158,11,0.12)' }}
            >
              <div className="grid grid-cols-2 gap-8">
                {[
                  { value: '$18.7M', label: 'Reclamation bond held in securities', color: '#F59E0B' },
                  { value: '0', label: 'Regulatory violations since inception', color: '#10B981' },
                  { value: '100%', label: 'Quarterly reports filed on schedule', color: '#10B981' },
                  { value: '2,156', label: 'Hectares under restoration monitoring', color: '#F59E0B' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="font-serif font-medium mb-1"
                      style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', color: stat.color, lineHeight: 1 }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: 'rgba(248,250,252,0.5)' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Agency logos / badges */}
            <div>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: 'rgba(245,158,11,0.5)', fontSize: '0.62rem', letterSpacing: '0.12em' }}>
                Regulated by
              </p>
              <div className="flex flex-wrap gap-3">
                {['NRC', 'EPA', 'Montana DEQ', 'US BLM', 'BLM'].map((agency) => (
                  <div
                    key={agency}
                    className="px-4 py-2 rounded-full text-xs font-medium"
                    style={{
                      background: 'rgba(248,250,252,0.05)',
                      border: '1px solid rgba(245,158,11,0.2)',
                      color: 'rgba(248,250,252,0.7)',
                    }}
                  >
                    {agency}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Compliance timeline */}
          <div className="reveal-right order-1 lg:order-2">
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-3 top-2 bottom-2 w-px timeline-line"
                style={{ opacity: 0.4 }}
              />

              <div className="space-y-1">
                {timelineEvents.map((ev, i) => (
                  <div
                    key={i}
                    className="flex gap-6 pl-10 relative py-4"
                    style={{ borderBottom: i < timelineEvents.length - 1 ? '1px solid rgba(245,158,11,0.06)' : 'none' }}
                  >
                    {/* Dot */}
                    <div
                      className="absolute left-0 top-5 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(30,41,59,1)', border: `2px solid ${typeColor(ev.type)}` }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: typeColor(ev.type) }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <span
                          className="text-xs font-medium px-2 py-0.5 rounded"
                          style={{
                            background: `${typeColor(ev.type)}18`,
                            color: typeColor(ev.type),
                            fontSize: '0.62rem',
                          }}
                        >
                          {ev.agency}
                        </span>
                        <span className="text-xs" style={{ color: 'rgba(248,250,252,0.35)', fontFamily: 'monospace' }}>
                          {ev.date}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(248,250,252,0.72)' }}>
                        {ev.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;