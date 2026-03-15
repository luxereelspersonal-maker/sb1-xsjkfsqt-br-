'use client';

import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';
import { Zap, MapPin, Target, Cpu, Server, ChartBar as BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Speed-first builds',
    description: 'Pages load in under 2 seconds, keeping your visitors engaged.',
  },
  {
    icon: MapPin,
    title: 'Local intent SEO',
    description: 'Dominate local search results with precision keyword targeting.',
  },
  {
    icon: Target,
    title: 'Conversion-first layout',
    description: 'Every pixel designed to turn visitors into qualified leads.',
  },
  {
    icon: Cpu,
    title: 'Automation that books',
    description: 'AI-powered appointment setting while you sleep.',
  },
  {
    icon: Server,
    title: 'Hosting made simple',
    description: 'Rock-solid infrastructure with zero technical headaches.',
  },
  {
    icon: BarChart3,
    title: 'No-fluff reporting',
    description: 'Real metrics that matter: leads, conversions, revenue.',
  },
];

const WhyBR = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="why" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 mb-8">
      <SectionBackground />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Why BP? <span className="text-gray-400">Because 'pretty' doesn't pay the bills.</span>
          </h2>
          <p className="text-gray-300 text-lg">
            We focus on what matters: measurable results and real revenue growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group"
              >
                <div className="h-full bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-cyan-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="mt-16 p-8 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl text-center"
        >
          <p className="text-2xl font-bold text-white mb-2">24/7 Lead Capture</p>
          <p className="text-gray-300">
            Your automated system works while you focus on closing deals.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyBR;
