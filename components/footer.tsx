'use client';

import { Zap, Facebook, Twitter, Linkedin, Mail, Instagram, Music, Youtube } from 'lucide-react';

const Footer = ({ onPricingClick }: { onPricingClick: () => void }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-t border-slate-800/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-cyan-500" />
              <span className="text-lg font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                BrainPower
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Websites that think. Leads that convert.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigate</h4>
            <nav className="space-y-2">
              <a
                href="#enquire"
                onClick={handleNavClick}
                className="text-gray-400 hover:text-cyan-500 transition-colors text-sm"
              >
                Enquire
              </a>
              <a
                href="#about"
                onClick={handleNavClick}
                className="text-gray-400 hover:text-cyan-500 transition-colors text-sm block"
              >
                About Us
              </a>
              <a
                href="#testimonials"
                onClick={handleNavClick}
                className="text-gray-400 hover:text-cyan-500 transition-colors text-sm block"
              >
                Testimonials
              </a>
              <a
                href="#why"
                onClick={handleNavClick}
                className="text-gray-400 hover:text-cyan-500 transition-colors text-sm block"
              >
                Why BP?
              </a>
              <a
                href="#booking"
                onClick={handleNavClick}
                className="text-gray-400 hover:text-cyan-500 transition-colors text-sm block"
              >
                1:1 CEO Call
              </a>
            </nav>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <nav className="space-y-2">
              <p className="text-gray-400 text-sm">Landing Pages</p>
              <p className="text-gray-400 text-sm block">Domain & Hosting</p>
              <p className="text-gray-400 text-sm block">Local SEO</p>
              <p className="text-gray-400 text-sm block">Lead Automation</p>
            </nav>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://www.instagram.com/brain.powerai/?__pwa=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@brainpowerrai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-500 transition-colors"
              >
                <Music className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@BrainPowerrAi/posts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-500 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="mailto:BrainPowerAi@outlook.com"
                className="text-gray-400 hover:text-cyan-500 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">
                <a href="mailto:BrainPowerAi@outlook.com" className="hover:text-cyan-500 transition-colors">
                  BrainPowerAi@outlook.com
                </a>
              </p>
              <p className="text-gray-400 text-sm">
                <a href="tel:+447956244108" className="hover:text-cyan-500 transition-colors">
                  +447956244108
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} BrainPower. All rights reserved.
          </p>
          <button
            onClick={onPricingClick}
            className="text-cyan-500 hover:text-cyan-400 text-sm font-semibold transition-colors"
          >
            Get Verified Pricing
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
