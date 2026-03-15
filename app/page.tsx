'use client';

import { useState, useRef } from 'react';
import Header from '@/components/header';
import Hero from '@/components/hero';
import Services from '@/components/services';
import About from '@/components/about';
import Testimonials from '@/components/testimonials';
import BookingComponent from '@/components/booking';
import Footer from '@/components/footer';
import PricingModal from '@/components/pricing-modal';
import VapiWidget from '@/components/vapi-widget';
import { Toaster } from 'sonner';

export default function Home() {
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const bookingRef = useRef<HTMLDivElement>(null);

  const handlePricingClick = () => {
    setIsPricingOpen(true);
  };


  const handleBookingClick = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePricingSuccess = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      setTimeout(() => {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  };

  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Header onPricingClick={handlePricingClick} />
      <Hero onBookingClick={handleBookingClick} />
      <Services onPricingClick={handlePricingClick} />
      <About />
      <Testimonials />
      <BookingComponent />
      <Footer onPricingClick={handlePricingClick} />
      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
        onSuccess={handlePricingSuccess}
      />
      <VapiWidget
        apiKey="7432bce2-b578-477f-83cd-e195d2933437"
        assistantId="f3461d20-b0b1-4549-82d4-e798763b95e7"
      />
      <Toaster position="bottom-right" theme="dark" />
    </main>
  );
}
