'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';

const BookingComponent = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="booking" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
      <SectionBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            1:1 CEO Call
          </h2>
          <p className="text-gray-300 text-lg">
            Book a personalized call with our CEO to discuss your growth strategy
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 overflow-hidden"
        >
          <div className="calendly-inline-widget" data-url="https://calendly.com/brainpowerai/30min?background_color=000000&text_color=fa3c3c&primary_color=23d4e3" style={{ minWidth: '320px', height: '700px' }} />
        </motion.div>
      </div>
    </section>
  );
};

export default BookingComponent;
