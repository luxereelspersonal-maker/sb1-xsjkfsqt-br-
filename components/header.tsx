'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const Header = ({ onPricingClick }: { onPricingClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'How We Work', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Book a Call', href: '#booking' },
    { label: 'Contact', href: '/enquire', isExternal: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    const isExternal = e.currentTarget.dataset.external === 'true';

    if (isExternal) {
      return;
    }

    e.preventDefault();
    if (href) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-transparent backdrop-blur-md border-b border-slate-800/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Image
              src="/BRAIN_PFP.png"
              alt="BrainPower Logo"
              width={40}
              height={40}
              className="rounded-lg"
              priority
            />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              BrainPower
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isExternal = 'isExternal' in link && link.isExternal;
              return isExternal ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-cyan-500 transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  data-external="false"
                  className="text-sm text-gray-300 hover:text-cyan-500 transition-colors"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Button
              onClick={onPricingClick}
              className="hidden sm:inline-flex bg-cyan-500 hover:bg-cyan-600 text-black font-semibold"
            >
              Get Verified Pricing
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black border-gray-800">
                <nav className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => {
                    const isExternal = 'isExternal' in link && link.isExternal;
                    return isExternal ? (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-gray-300 hover:text-cyan-500 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={handleNavClick}
                        className="text-gray-300 hover:text-cyan-500 transition-colors"
                      >
                        {link.label}
                      </a>
                    );
                  })}
                  <Button
                    onClick={() => {
                      onPricingClick();
                      setIsOpen(false);
                    }}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold"
                  >
                    Get Verified Pricing
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
