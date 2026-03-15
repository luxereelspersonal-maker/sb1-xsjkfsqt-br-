'use client';

import { motion } from 'framer-motion';
import { SectionBackground } from '@/components/section-background';
import { CircleCheck as CheckCircle2, Search, Zap, TrendingUp } from 'lucide-react';

const timeline = [
  {
    icon: Search,
    title: 'Audit',
    description: 'We analyze your current situation and identify growth opportunities.',
  },
  {
    icon: Zap,
    title: 'Build',
    description: 'We create high-converting pages, SEO strategy, and automation setup.',
  },
  {
    icon: CheckCircle2,
    title: 'Launch',
    description: 'Your new system goes live and starts capturing qualified leads immediately.',
  },
  {
    icon: TrendingUp,
    title: 'Optimize',
    description: 'We continuously refine and scale what works, maximizing your ROI.',
  },
];

const About = () => {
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

  const itemVariants = {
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
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
      <SectionBackground />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              About BrainPower
            </h2>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              We started BrainPower because we were frustrated watching brilliant local businesses lose to competitors with better digital presence.
            </p>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Our mission is simple: give local businesses the same marketing firepower as big corporations. No fluff. No vanity metrics. Just real growth.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              We've helped 200+ local businesses generate over 19,000 qualified leads. Every business we work with sees measurable results within 30 days.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8"
          >
            <div className="space-y-6">
              <div>
                <p className="text-5xl font-bold text-cyan-500">74</p>
                <p className="text-gray-300">Local businesses transformed</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-cyan-500">19K+</p>
                <p className="text-gray-300">Qualified leads generated</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-cyan-500">3x</p>
                <p className="text-gray-300">Average lead increase</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">Our Process</h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {timeline.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 relative">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-cyan-500" />
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="hidden lg:block absolute left-full top-1/2 w-8 -translate-y-1/2 h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                      )}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {step.title}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
