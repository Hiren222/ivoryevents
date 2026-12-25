'use client';

import { useState } from 'react';
import type { EventTypeOption } from '@/lib/site-data';
import BeforeAfterSection from './BeforeAfterSection';
import ContactSection from './ContactSection';
import FloatingActions from './FloatingActions';
import Footer from './Footer';
import GallerySection from './GallerySection';
import HeroSection from './HeroSection';
import Navbar from './Navbar';
import ReviewsSection from './ReviewsSection';
import ServicesSection from './ServicesSection';
import StatsCounterBar from './StatsCounterBar';
import WhyChooseUsSection from './WhyChooseUsSection';

export default function LandingPageClient() {
  const [selectedEventType, setSelectedEventType] =
    useState<EventTypeOption>('Birthday');

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <Navbar />
      <main>
        <HeroSection />
        <StatsCounterBar />
        <BeforeAfterSection onSelectEventType={setSelectedEventType} />
        <ServicesSection onSelectEventType={setSelectedEventType} />
        <WhyChooseUsSection />
        <GallerySection onSelectEventType={setSelectedEventType} />
        <ReviewsSection />
        <ContactSection
          selectedEventType={selectedEventType}
          onEventTypeChange={setSelectedEventType}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
