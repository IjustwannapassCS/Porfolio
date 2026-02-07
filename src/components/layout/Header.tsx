'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Disc3 } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'Tools', href: '#tools' },
  { name: 'Development', href: '#development' },
  { name: 'DJ Services', href: '#dj-services' },
  { name: 'Production', href: '#production' },
  { name: 'Creative', href: '#creative' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'shadow-lg border-b-2'
          : 'bg-transparent'
      }`}
      style={
        isScrolled
          ? {
              backgroundColor: 'rgba(10, 10, 26, 0.95)',
              borderBottomColor: '#d946ef40',
              boxShadow: '0 0 20px rgba(217, 70, 239, 0.15)'
            }
          : {}
      }
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <button
              onClick={() => scrollToSection('#hero')}
              className="text-2xl md:text-3xl font-bold hover:shadow-lg transition-all"
              style={{ color: '#d946ef' }}
            >
              CMB
            </button>
            <Disc3 className="h-4 w-4 md:h-5 md:w-5" style={{ color: '#f97316' }} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium transition-all hover:scale-105"
                style={{ '--tw-hover-bg': 'rgba(217, 70, 239, 0.1)' } as any}
              >
                {item.name}
              </Button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="transition-all hover:scale-110"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" style={{ color: '#f97316' }} />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div style={{
              borderTop: '2px solid #d946ef40',
              backgroundColor: 'rgba(10, 10, 26, 0.98)'
            }} className="md:hidden backdrop-blur-xl">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  variant="ghost"
                  onClick={() => scrollToSection(item.href)}
                  className="w-full justify-start text-left text-sm font-medium transition-all hover:scale-105"
                  style={{ '--tw-hover-bg': 'rgba(217, 70, 239, 0.1)' } as any}
                >
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
