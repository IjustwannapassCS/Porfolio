'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Music,
  Disc3,
  Calendar,
  Download,
  ExternalLink,
  Users,
  TrendingUp,
  Mic2,
  Headphones,
  PartyPopper,
  Waves,
} from 'lucide-react';

const djInfo = {
  name: 'DJ Kojic San',
  tagline: 'Creating Unforgettable Musical Experiences',
  genres: ['House', 'Techno', 'EDM', 'Hip-Hop', 'Trap', 'R&B', 'Electronic'],
  highlights: [
    '100+ Events Performed',
    '5+ Years DJ Experience',
    'Club & Festival Performances',
    'Private Events & Weddings',
    'Custom Mix Sets',
    'Live Remixing',
  ],
  venues: [
    'Clubs & Nightlife Venues',
    'Festivals & Concerts',
    'Corporate Events',
    'Private Parties',
    'Weddings & Celebrations',
  ],
  services: [
    {
      title: 'Club Sets',
      description: 'High-energy performances for nightlife venues and clubs',
      duration: '2-4 hours',
      color: '#ec4899',
      icon: Disc3,
    },
    {
      title: 'Private Events',
      description: 'Customized music for parties, weddings, and celebrations',
      duration: '3-6 hours',
      color: '#f97316',
      icon: Users,
    },
    {
      title: 'Corporate Events',
      description: 'Professional entertainment for business functions',
      duration: '4-8 hours',
      color: '#d946ef',
      icon: Music,
    },
    {
      title: 'Festival Appearances',
      description: 'Dynamic performances for music festivals and concerts',
      duration: '1-2 hours',
      color: '#8b5cf6',
      icon: PartyPopper,
    },
  ],
};

export default function DJSection() {
  return (
    <section id="dj-services" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Vibrant animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl float-animation opacity-20" style={{ backgroundColor: '#f97316' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl float-animation opacity-20" style={{ animationDelay: '2s', backgroundColor: '#8b5cf6' }} />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full blur-3xl float-animation opacity-15" style={{ animationDelay: '4s', backgroundColor: '#d946ef' }} />
        <div className="absolute top-3/4 left-1/3 w-[200px] h-[200px] rounded-full blur-3xl float-animation opacity-15" style={{ animationDelay: '1s', backgroundColor: '#ec4899' }} />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{
            background: 'linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            DJ Press Kit & Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Professional DJ services with years of experience creating unforgettable musical experiences
          </p>
        </div>

        {/* Hero Card with Image - Special DJ Section */}
        <div className="mb-12">
          <Card className="border-2 overflow-hidden hover:scale-[1.02] transition-all duration-500" style={{ borderColor: '#f97316', background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.05), rgba(139, 92, 246, 0.05))' }}>
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative">
                <img
                  src="/images/dj-performance.jpg"
                  alt="DJ Performance"
                  className="w-full h-full object-cover min-h-[450px]"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-background/20" />
                {/* Animated waveform decoration */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-1 opacity-60">
                  <Waves className="h-4 w-4" style={{ color: '#f97316' }} />
                  <Waves className="h-4 w-4" style={{ color: '#ec4899' }} />
                  <Waves className="h-4 w-4" style={{ color: '#8b5cf6' }} />
                  <Waves className="h-4 w-4" style={{ color: '#d946ef' }} />
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center relative">
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-10" style={{
                  background: 'radial-gradient(circle at center, #f97316, transparent 70%)'
                }} />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 rounded-2xl shadow-2xl pulse-glow" style={{ backgroundColor: '#f97316' }}>
                      <Disc3 className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#f97316' }}>
                        {djInfo.name}
                      </h3>
                      <p className="text-xl font-semibold mb-4" style={{ color: '#ec4899' }}>
                        {djInfo.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Genres */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                      Genres
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {djInfo.genres.map((genre, index) => (
                        <Badge
                          key={genre}
                          className="text-sm py-2 px-4 hover:scale-110 transition-transform"
                          style={{
                            backgroundColor: ['#f97316', '#ec4899', '#8b5cf6', '#d946ef', '#06b6d4', '#10b981'][index % 6],
                            color: 'white'
                          }}
                        >
                          {genre}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                      Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {djInfo.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2 p-3 rounded-xl border hover:translate-x-1 transition-all"
                          style={{ borderColor: '#8b5cf640', backgroundColor: 'rgba(139, 92, 246, 0.05)' }}
                        >
                          <TrendingUp className="h-4 w-4 flex-shrink-0" style={{ color: '#8b5cf6' }} />
                          <span className="text-sm text-foreground/90">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      className="flex-1 text-white font-semibold hover:scale-105 transition-all shadow-xl"
                      style={{ background: 'linear-gradient(135deg, #f97316, #ec4899)' }}
                    >
                      <Calendar className="mr-2 h-5 w-5" />
                      Book Now
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1 border-2 hover:scale-105 transition-all"
                      style={{ borderColor: '#8b5cf6' }}
                      asChild
                    >
                      <a
                        href="/images/dj-performance.jpg"
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="mr-2 h-5 w-5" />
                        Press Kit
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Services Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ color: '#ec4899' }}>Services Offered</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {djInfo.services.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="text-center hover:scale-105 hover:shadow-2xl transition-all duration-300 border-2"
                  style={{ borderColor: service.color }}
                >
                  <CardHeader>
                    <div
                      className={`p-4 rounded-xl w-fit mx-auto mb-4 shadow-xl`}
                      style={{ backgroundColor: service.color }}
                    >
                      <ServiceIcon className="h-10 w-10 text-white" />
                    </div>
                    <CardTitle className="text-lg font-semibold" style={{ color: service.color }}>
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground/80 mb-4">
                      {service.description}
                    </p>
                    <Badge
                      className="w-full justify-center py-2 text-white font-medium"
                      style={{ backgroundColor: service.color }}
                    >
                      {service.duration}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Venues & Stats */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-2 hover:scale-[1.02] transition-all duration-300" style={{ borderColor: '#d946ef' }}>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: '#d946ef' }}>
                  <Headphones className="h-5 w-5 text-white" />
                </div>
                <CardTitle style={{ color: '#d946ef' }}>
                  Venues & Events
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {djInfo.venues.map((venue) => (
                  <li
                    key={venue}
                    className="flex items-center gap-2 p-3 rounded-xl border hover:translate-x-1 transition-all"
                    style={{ borderColor: '#d946ef30', backgroundColor: 'rgba(217, 70, 239, 0.05)' }}
                  >
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#d946ef' }} />
                    <span className="text-sm text-foreground/90">{venue}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 hover:scale-[1.02] transition-all duration-300" style={{ borderColor: '#8b5cf6', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(249, 115, 22, 0.05))' }}>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: '#8b5cf6' }}>
                  <Users className="h-5 w-5 text-white" />
                </div>
                <CardTitle style={{ color: '#8b5cf6' }}>
                  Performance Stats
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-5 rounded-xl border-2 hover:scale-110 transition-all" style={{ borderColor: '#f9731630', backgroundColor: 'rgba(249, 115, 22, 0.05)' }}>
                  <div className="text-4xl font-bold mb-1" style={{ color: '#f97316' }}>100+</div>
                  <div className="text-sm text-foreground/70">Events</div>
                </div>
                <div className="text-center p-5 rounded-xl border-2 hover:scale-110 transition-all" style={{ borderColor: '#ec489940', backgroundColor: 'rgba(236, 72, 153, 0.05)' }}>
                  <div className="text-4xl font-bold mb-1" style={{ color: '#ec4899' }}>5+</div>
                  <div className="text-sm text-foreground/70">Years</div>
                </div>
                <div className="text-center p-5 rounded-xl border-2 hover:scale-110 transition-all" style={{ borderColor: '#8b5cf640', backgroundColor: 'rgba(139, 92, 246, 0.05)' }}>
                  <div className="text-4xl font-bold mb-1" style={{ color: '#8b5cf6' }}>10K+</div>
                  <div className="text-sm text-foreground/70">Audience</div>
                </div>
                <div className="text-center p-5 rounded-xl border-2 hover:scale-110 transition-all" style={{ borderColor: '#d946ef40', backgroundColor: 'rgba(217, 70, 239, 0.05)' }}>
                  <div className="text-4xl font-bold mb-1" style={{ color: '#d946ef' }}>7</div>
                  <div className="text-sm text-foreground/70">Genres</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
