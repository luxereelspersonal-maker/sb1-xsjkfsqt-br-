'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { SectionBackground } from '@/components/section-background';
import { Zap, Phone, CircleCheck as CheckCircle2, Smartphone, Globe, MapPin, Target, MessageSquare, ChartBar as BarChart3, Lightbulb } from 'lucide-react';

const coreOffers = [
  {
    icon: Smartphone,
    title: 'Tailored Professional Landing Page Design',
    subtitle: 'High-Converting Pages',
    description: 'Custom-designed landing pages optimized for conversions. Built with your brand identity and focused on turning visitors into leads and customers.',
    features: [
      'Custom brand design',
      'Conversion optimization',
      'Mobile-first responsive',
      'Fast loading speeds',
    ],
  },
  {
    icon: Globe,
    title: 'Website + Domain Development',
    subtitle: 'Complete Web Presence',
    description: 'Full website development with domain registration and management. Fully hosted and maintained so you never have to worry about technical details.',
    features: [
      'Custom website design',
      'Domain registration',
      'Premium hosting',
      'SSL certificates & backups',
    ],
  },
  {
    icon: BarChart3,
    title: 'SEO Keyword Rankings',
    subtitle: 'Organic Traffic Growth',
    description: 'Strategic keyword research and on-page optimization to improve your rankings. Track progress with monthly reports showing your growth in search visibility.',
    features: [
      'Keyword research & strategy',
      'On-page SEO optimization',
      'Technical SEO audit',
      'Monthly performance reports',
    ],
  },
  {
    icon: MapPin,
    title: 'Google Business Profile Optimization',
    subtitle: 'Local Search Dominance',
    description: 'Full management of your Google Business Profile. Optimize for local search, manage reviews, and capture customers searching for your services.',
    features: [
      'Profile setup & optimization',
      'Review management',
      'Local search rankings',
      'Q&A automation',
    ],
  },
  {
    icon: Target,
    title: 'Creative Ad Marketing',
    subtitle: 'Targeted Campaigns',
    description: 'Strategic paid advertising campaigns across platforms. Data-driven approach to reach your ideal customers with compelling creative.',
    features: [
      'Campaign strategy & setup',
      'Ad creative development',
      'Audience targeting',
      'Performance tracking & optimization',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Backend Automation',
    subtitle: 'Smart Workflows',
    description: 'Automate your business processes behind the scenes. Streamline operations, reduce manual work, and improve efficiency.',
    features: [
      'Custom automation workflows',
      'CRM integration',
      'Data synchronization',
      'Process optimization',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Lead Generation & Qualification',
    subtitle: 'Smart Lead Capture',
    description: 'Intelligent lead capture systems that identify and qualify prospects. Only connect you with the leads most likely to convert.',
    features: [
      'Multi-channel lead capture',
      'Automated qualification',
      'Lead scoring',
      'CRM integration',
    ],
  },
  {
    icon: Phone,
    title: 'Autonomous Receptionist',
    subtitle: '24/7 Call Answering & Bookings',
    description: 'AI-powered receptionist answering calls 24/7. Captures details, books appointments, and sends confirmations. Never miss a call again.',
    features: [
      'Instant call answering',
      'Smart call routing',
      'Appointment booking',
      'SMS confirmations & reminders',
    ],
  },
  {
    icon: Zap,
    title: '1:1 Support',
    subtitle: 'Private Message Access',
    description: 'Direct access to our team for support and strategy. Get personalized guidance and quick solutions to keep your business moving forward.',
    features: [
      'Direct messaging access',
      'Priority support',
      'Strategy consultations',
      'Quick problem resolution',
    ],
  },
];

const packages = [
  {
    name: 'Starter',
    subtitle: 'Landing Page + Basic Setup',
    features: [
      'Professional landing page design',
      'Domain registration & hosting',
      'Basic SEO optimization',
      'Email support',
    ],
    cta: 'Get Verified Pricing',
  },
  {
    name: 'Growth',
    subtitle: 'Complete Web Presence + Marketing',
    featured: true,
    features: [
      'Everything in Starter',
      'Full website development',
      'Google Business Profile optimization',
      'Creative ad marketing campaigns',
      'Lead generation setup',
    ],
    cta: 'Get Verified Pricing',
  },
  {
    name: 'Pro',
    subtitle: 'Full Automation Platform',
    features: [
      'Everything in Growth',
      'Autonomous receptionist (24/7)',
      'Backend automation & integrations',
      'Advanced lead qualification',
      '1:1 priority support',
      'Monthly strategy sessions',
    ],
    cta: 'Get Verified Pricing',
  },
];

const Services = ({ onPricingClick }: { onPricingClick: () => void }) => {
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
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900">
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
            Complete Service Platform
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Everything you need to grow your online business presence. We understand that everything is shifting to a digital reality so having a strong presence means more money for you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Pricing Plans
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl overflow-hidden p-8 border transition-all ${
                  pkg.featured
                    ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border-cyan-500/50 lg:scale-105'
                    : 'bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-cyan-500/50'
                }`}
              >
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <GlowingEffect
                    disabled={false}
                    blur={10}
                    spread={30}
                    proximity={120}
                    inactiveZone={0.55}
                    movementDuration={1.6}
                    borderWidth={1}
                    glow={true}
                    variant="default"
                  />
                </div>

                <div className="relative z-10">
                  {pkg.featured && (
                    <div className="inline-block bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full mb-4">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-white mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-cyan-400 font-semibold mb-6">
                    {pkg.subtitle}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-300 flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={onPricingClick}
                    className={`w-full font-bold rounded-lg transition-all ${
                      pkg.featured
                        ? 'bg-cyan-500 hover:bg-cyan-600 text-black'
                        : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                    }`}
                  >
                    {pkg.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
