'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';

const Hero = ({
  onBookingClick,
}: {
  onBookingClick: () => void;
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    exit: {
      opacity: 0,
      y: -30,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <SectionBackground variant="hero" />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
              Websites think
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Leads convert
            </span>
          </h1>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-12">
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Professional landing pages, websites, SEO, Google Business Profile optimization.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center"
        >
          <Button
            onClick={onBookingClick}
            variant="outline"
            className="px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg border-cyan-400 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-300 font-bold rounded-lg transition-all min-h-14 sm:min-h-auto shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70"
          >
            Book A 1:1 CEO Call
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
