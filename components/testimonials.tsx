'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SectionBackground } from '@/components/section-background';
import { supabase } from '@/lib/supabase';
import type { Testimonial } from '@/lib/types';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setTestimonials(data || []);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <section id="testimonials" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 overflow-hidden">
      <SectionBackground />
      <div className="max-w-6xl mx-auto relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Client Testimonials & Reviews
          </h2>
          <p className="text-gray-300 text-lg">
            See what our satisfied clients are saying about our work
          </p>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-gray-400">Loading testimonials...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '0px 0px -50px 0px' }}
                className="bg-zinc-900 rounded-lg p-8 border border-zinc-800 flex flex-col"
              >
                <p className="text-gray-300 text-lg mb-6 leading-relaxed flex-grow">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="text-blue-400 font-semibold">
                    — {testimonial.author}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {testimonial.industry}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
