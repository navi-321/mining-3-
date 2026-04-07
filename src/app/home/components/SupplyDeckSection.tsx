'use client';

import React, { useEffect, useRef, useState } from 'react';

type Role = 'utility' | 'investor' | 'jv';
type ContactMethod = 'email' | 'call';

const SupplyDeckSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState<Role>('utility');
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    volume: '',
  });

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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    /* Backend integration point — connect to CRM or email handler */
    setSubmitted(true);
  };

  const roleLabels: Record<Role, string> = {
    utility: 'Utility Buyer',
    investor: 'Investor / SWF',
    jv: 'JV Operator',
  };

  const volumeOptions = [
    'Under 100K lbs / yr',
    '100K – 500K lbs / yr',
    '500K – 2M lbs / yr',
    'Over 2M lbs / yr',
    'Investor / not applicable',
  ];

  return (
    <section id="partners" ref={sectionRef} className="section-pearl py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="reveal mb-16 lg:mb-20">
          <p
            className="text-section-label font-medium uppercase tracking-widest mb-4"
            style={{ color: 'rgba(30,41,59,0.5)', fontSize: '0.68rem', letterSpacing: '0.14em' }}
          >
            04 — Partnerships
          </p>
          <h2
            className="font-serif font-light max-w-2xl"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#1E293B' }}
          >
            Long-term supply. Proven operations.
          </h2>
          <p className="mt-4 text-base font-light max-w-xl" style={{ color: 'rgba(30,41,59,0.6)' }}>
            We partner with select organizations on multi-year contracts. If your procurement window is 2027–2032, we have capacity to discuss.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Context / partner types */}
          <div className="reveal-left space-y-8">
            <div className="space-y-6">
              {[
                {
                  role: 'Energy Utility Procurement',
                  desc: 'We provide multi-year fixed-price and indexed supply agreements, with delivery through certified processing facilities. Current open capacity: 450K metric tons annually from 2028.',
                  icon: '⚛',
                },
                {
                  role: 'Strategic Energy Security',
                  desc: 'Direct offtake equity arrangements available for sovereign funds seeking physical resource exposure without commodity trading. Minimum commitment: 5-year tranche.',
                  icon: '🏛',
                },
                {
                  role: 'Mining Joint Ventures',
                  desc: 'We bring operational expertise, regulatory compliance management, and established extraction technology. We evaluate JV proposals on permitted resource deposits in Montana regions.',
                  icon: '⛏',
                },
              ].map((item) => (
                <div
                  key={item.role}
                  className="rounded-2xl p-6"
                  style={{
                    background: 'rgba(30,41,59,0.04)',
                    border: '1px solid rgba(30,41,59,0.1)',
                  }}
                >
                  <div className="flex gap-4 items-start">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <h4
                        className="font-serif text-lg font-medium mb-2"
                        style={{ color: '#1E293B', letterSpacing: '-0.01em' }}
                      >
                        {item.role}
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(30,41,59,0.6)' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary CTA — gated PDF */}
            <div
              className="rounded-2xl p-6"
              style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-3"
                style={{ color: 'rgba(30,41,59,0.5)', fontSize: '0.65rem', letterSpacing: '0.12em' }}
              >
                Research Stage?
              </p>
              <h4 className="font-serif text-xl font-light mb-2" style={{ color: '#1E293B' }}>
                Download Environmental Report
              </h4>
              <p className="text-sm mb-5" style={{ color: 'rgba(30,41,59,0.6)' }}>
                28-page technical report: extraction methodology, monitoring data from MT-3, and comparative environmental performance. No sales call required.
              </p>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium cta-secondary"
                style={{ borderColor: '#F59E0B', color: '#1E293B' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download Report (PDF, 5.1 MB)
              </button>
            </div>
          </div>

          {/* Right: Supply deck request form */}
          <div className="reveal-right">
            {submitted ? (
              <div
                className="rounded-2xl p-10 text-center"
                style={{ background: '#1E293B', border: '1px solid rgba(245,158,11,0.15)' }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-light mb-3" style={{ color: '#F8FAFC' }}>
                  Request received.
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(248,250,252,0.6)' }}>
                  We'll review your submission and respond within 2 business days. Our information package includes production forecasts, contract structures, and full regulatory documentation.
                </p>
              </div>
            ) : (
              <div
                className="rounded-2xl overflow-hidden"
                style={{ background: '#1E293B', border: '1px solid rgba(245,158,11,0.12)' }}
              >
                {/* Form header */}
                <div
                  className="px-8 py-6"
                  style={{ borderBottom: '1px solid rgba(245,158,11,0.1)' }}
                >
                  <h3 className="font-serif text-xl font-light" style={{ color: '#F8FAFC' }}>
                    Request Information Package
                  </h3>
                  <p className="text-sm mt-1" style={{ color: 'rgba(248,250,252,0.45)' }}>
                    Sent directly to our partnerships team — no automated sequences.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
                  {/* Role selector */}
                  <div>
                    <label className="block text-xs font-medium mb-2 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                      Your Role
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {(Object.keys(roleLabels) as Role[]).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`toggle-btn px-4 py-2 rounded-full text-xs font-medium ${role === r ? 'active' : ''}`}
                          style={
                            role === r
                              ? { background: '#F59E0B', color: '#1E293B', border: '1.5px solid #F59E0B' }
                              : { background: 'transparent', color: 'rgba(248,250,252,0.6)', border: '1.5px solid rgba(245,158,11,0.2)' }
                          }
                        >
                          {roleLabels[r]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Company + Name */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                        Company
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Organization name"
                        className="form-input w-full rounded-lg px-4 py-2.5 text-sm"
                        style={{ background: 'rgba(248,250,252,0.07)', border: '1.5px solid rgba(245,158,11,0.15)', color: '#F8FAFC' }}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="form-input w-full rounded-lg px-4 py-2.5 text-sm"
                        style={{ background: 'rgba(248,250,252,0.07)', border: '1.5px solid rgba(245,158,11,0.15)', color: '#F8FAFC' }}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Procurement volume */}
                  <div>
                    <label className="block text-xs font-medium mb-1.5 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                      Annual Volume Requirements
                    </label>
                    <select
                      className="form-input w-full rounded-lg px-4 py-2.5 text-sm appearance-none"
                      style={{ background: 'rgba(248,250,252,0.07)', border: '1.5px solid rgba(245,158,11,0.15)', color: '#F8FAFC' }}
                      value={formData.volume}
                      onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                    >
                      <option value="" style={{ background: '#1E293B' }}>Select range…</option>
                      {volumeOptions.map((v) => (
                        <option key={v} value={v} style={{ background: '#1E293B' }}>{v}</option>
                      ))}
                    </select>
                  </div>

                  {/* Contact method toggle */}
                  <div>
                    <label className="block text-xs font-medium mb-2 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                      Preferred Contact
                    </label>
                    <div
                      className="flex rounded-lg p-1 gap-1"
                      style={{ background: 'rgba(248,250,252,0.05)', border: '1px solid rgba(245,158,11,0.1)' }}
                    >
                      {(['email', 'call'] as ContactMethod[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setContactMethod(m)}
                          className="flex-1 py-2 rounded text-xs font-medium transition-all duration-200"
                          style={
                            contactMethod === m
                              ? { background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' }
                              : { color: 'rgba(248,250,252,0.4)' }
                          }
                        >
                          {m === 'email' ? '✉ Email' : '📞 Scheduled Call'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Email or phone */}
                  {contactMethod === 'email' ? (
                    <div>
                      <label className="block text-xs font-medium mb-1.5 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@organization.com"
                        className="form-input w-full rounded-lg px-4 py-2.5 text-sm"
                        style={{ background: 'rgba(248,250,252,0.07)', border: '1.5px solid rgba(245,158,11,0.15)', color: '#F8FAFC' }}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-medium mb-1.5 uppercase tracking-widest" style={{ color: 'rgba(245,158,11,0.7)', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (406) 000-0000"
                        className="form-input w-full rounded-lg px-4 py-2.5 text-sm"
                        style={{ background: 'rgba(248,250,252,0.07)', border: '1.5px solid rgba(245,158,11,0.15)', color: '#F8FAFC' }}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full text-sm font-medium cta-primary mt-2"
                  >
                    Request Information Package →
                  </button>

                  <p className="text-center text-xs" style={{ color: 'rgba(248,250,252,0.3)' }}>
                    Your information is shared only with CoreStream's partnerships team. No third-party distribution.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupplyDeckSection;