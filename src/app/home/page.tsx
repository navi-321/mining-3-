'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ProcessSection from './components/ProcessSection';
import MonitoringSection from './components/MonitoringSection';
import ComplianceSection from './components/ComplianceSection';
import SupplyDeckSection from './components/SupplyDeckSection';
import ClosingCTASection from './components/ClosingCTASection';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProcessSection />
        <MonitoringSection />
        <ComplianceSection />
        <SupplyDeckSection />
        <ClosingCTASection />
      </main>
      <Footer />
    </div>
  );
}