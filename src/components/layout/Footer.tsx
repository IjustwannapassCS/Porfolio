'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Heart,
  ArrowUp,
  Disc3,
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2" style={{ borderTopColor: '#d946ef30', background: 'rgba(10, 10, 26, 0.5)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand & Bio */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-2xl font-bold" style={{ color: '#d946ef' }}>
                Carlos Miguel V. Bautista
              </h3>
              <Disc3 className="h-5 w-5" style={{ color: '#f97316' }} />
            </div>
            <p className="font-semibold mb-2" style={{ color: '#ec4899' }}>
              Developer • DJ • Music Producer
            </p>
            <p className="text-sm text-foreground/70">
              Creating unique digital experiences through code, music, and design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: '#06b6d4' }}>Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#hero"
                  className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#development"
                  className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#dj-services"
                  className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                >
                  DJ Services
                </a>
              </li>
              <li>
                <a
                  href="#production"
                  className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                >
                  Music Production
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-foreground/70 hover:text-foreground transition-colors text-sm"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: '#8b5cf6' }}>Connect</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <Mail className="h-4 w-4" style={{ color: '#d946ef' }} />
                <span>carlos@bautista.dev</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <MapPin className="h-4 w-4" style={{ color: '#8b5cf6' }} />
                <span>Available Worldwide</span>
              </div>

              {/* Social Icons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  className="h-9 w-9 border-2 hover:scale-110 transition-all"
                  style={{ borderColor: '#f97316' }}
                >
                  <a
                    href="https://www.instagram.com/kojic_san/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  className="h-9 w-9 border-2 hover:scale-110 transition-all"
                  style={{ borderColor: '#ec4899' }}
                >
                  <a
                    href="https://linkedin.com/in/carlosbautista"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  className="h-9 w-9 border-2 hover:scale-110 transition-all"
                  style={{ borderColor: '#06b6d4' }}
                >
                  <a
                    href="https://github.com/carlosbautista"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-8" style={{ background: 'linear-gradient(90deg, transparent, #d946ef30, transparent)' }} />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Carlos Miguel V. Bautista. All rights reserved.
          </p>
          <p className="text-sm text-foreground/60 flex items-center gap-1">
            Made with <Heart className="h-4 w-4" style={{ color: '#f97316', fill: '#f97316' }} /> using
            <span style={{ color: '#8b5cf6' }}>Next.js & Tailwind CSS</span>
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="gap-2 hover:scale-105 transition-all"
            style={{ '--tw-hover-bg': 'rgba(139, 92, 246, 0.1)' } as any}
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
