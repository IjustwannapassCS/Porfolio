'use client';

import { Button } from '@/components/ui/button';
import { ArrowDown, Download, ExternalLink, Disc3, Music } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 opacity-20" style={{
        background: 'radial-gradient(circle at 30% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)'
      }} />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Photo */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border-4 soft-glow" style={{ borderColor: '#8b5cf6' }}>
                <img
                  src="/images/profile.jpg"
                  alt="Carlos Miguel V. Bautista"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6" style={{ color: '#d946ef' }}>
              Carlos Miguel V. Bautista
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4" style={{ color: '#f97316' }}>
              Developer • DJ • Music Producer
            </p>

            <p className="text-base sm:text-lg lg:text-xl text-foreground/80 mb-8 leading-relaxed">
              A passionate creator blending code, music, and design to craft unique digital experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => scrollToSection('#development')}
                className="text-base font-semibold transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #d946ef)' }}
              >
                View Work
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('#contact')}
                className="text-base font-semibold border-2 transition-all hover:scale-105"
                style={{ borderColor: '#ec4899' }}
              >
                Contact Me
              </Button>
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="text-base font-semibold transition-all hover:scale-105"
                style={{ backgroundColor: '#f97316' }}
              >
                <a
                  href="/images/resume.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Social Link */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <a
                href="https://www.instagram.com/kojic_san/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg transition-colors font-semibold hover:opacity-80"
                style={{ color: '#a855f7' }}
              >
                @kojic_san
              </a>
            </div>

            {/* Quick stats */}
            <div className="mt-10 flex gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: '#06b6d4' }}>100+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: '#8b5cf6' }}>5+</div>
                <div className="text-sm text-muted-foreground mt-1">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: '#d946ef' }}>10K+</div>
                <div className="text-sm text-muted-foreground mt-1">Audience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scrollToSection('#tools')}
          style={{ color: '#a855f7' }}
        >
          <ArrowDown className="h-6 w-6" />
        </Button>
      </div>
    </section>
  );
}
