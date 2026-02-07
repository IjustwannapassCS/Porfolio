'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Music,
  Play,
  Pause,
  ExternalLink,
  Headphones,
  Sliders,
  FileAudio,
  Download,
} from 'lucide-react';

const tracks = [
  {
    id: 1,
    title: 'Midnight Groove',
    genre: 'House',
    duration: '3:45',
    description: 'Deep house track with melodic elements',
    link: 'https://drive.google.com/drive/folders/1ok8F_aZrxVEzm95nGsa4EyJP8MJHgibi?usp=sharing',
    color: '#d946ef',
  },
  {
    id: 2,
    title: 'Neon Dreams',
    genre: 'Techno',
    duration: '5:20',
    description: 'Progressive techno with driving bass',
    link: 'https://drive.google.com/drive/folders/1ok8F_aZrxVEzm95nGsa4EyJP8MJHgibi?usp=sharing',
    color: '#ec4899',
  },
  {
    id: 3,
    title: 'Urban Flow',
    genre: 'Hip-Hop',
    duration: '3:10',
    description: 'Modern hip-hop instrumental',
    link: 'https://drive.google.com/drive/folders/1ok8F_aZrxVEzm95nGsa4EyJP8MJHgibi?usp=sharing',
    color: '#f97316',
  },
  {
    id: 4,
    title: 'Sunset Vibes',
    genre: 'EDM',
    duration: '4:30',
    description: 'Chill EDM perfect for relaxation',
    link: 'https://drive.google.com/drive/folders/1ok8F_aZrxVEzm95nGsa4EyJP8MJHgibi?usp=sharing',
    color: '#8b5cf6',
  },
];

const productionServices = [
  {
    title: 'Music Production',
    description: 'Create original tracks in various genres with professional mixing and mastering',
    icon: Sliders,
    color: '#06b6d4',
  },
  {
    title: 'Remix Services',
    description: 'Transform existing songs into unique remixes tailored to your style',
    icon: FileAudio,
    color: '#8b5cf6',
  },
  {
    title: 'Mixing & Mastering',
    description: 'Professional audio mixing and mastering for crystal clear sound',
    icon: Headphones,
    color: '#d946ef',
  },
  {
    title: 'Sound Design',
    description: 'Custom sound design for projects, films, games, and advertisements',
    icon: Music,
    color: '#f97316',
  },
];

export default function ProductionSection() {
  const [currentTrack, setCurrentTrack] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (trackId: number) => {
    if (currentTrack === trackId && isPlaying) {
      setIsPlaying(false);
    } else if (currentTrack === trackId && !isPlaying) {
      setIsPlaying(true);
    } else {
      setCurrentTrack(trackId);
      setIsPlaying(true);
    }
  };

  return (
    <section id="production" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl float-animation opacity-15" style={{ backgroundColor: '#8b5cf6' }} />
        <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] rounded-full blur-3xl float-animation opacity-15" style={{ animationDelay: '2s', backgroundColor: '#d946ef' }} />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#d946ef' }}>
            Music Production Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Professional music production, remixing, and sound design services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {productionServices.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <Card
                key={service.title}
                className="text-center hover:scale-105 transition-all duration-300 hover:shadow-xl border-2"
                style={{ borderColor: `${service.color}30` }}
              >
                <CardHeader>
                  <div
                    className={`p-4 rounded-xl w-fit mx-auto mb-4 shadow-lg hover:scale-110 transition-transform`}
                    style={{ backgroundColor: service.color }}
                  >
                    <ServiceIcon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold" style={{ color: service.color }}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <Card className="border-2 overflow-hidden hover:scale-[1.01] transition-all duration-500" style={{ borderColor: '#d946ef' }}>
            <div className="relative">
              <img
                src="/images/production.jpg"
                alt="Music Production Studio"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-background/20" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#ec4899' }}>
                  Full Production Portfolio
                </h3>
                <p className="text-foreground/80 mb-4 max-w-2xl">
                  Explore complete discography with original tracks, remixes, and collaborations on Google Drive
                </p>
                <Button
                  size="lg"
                  className="text-white font-semibold hover:scale-105 transition-all"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #d946ef)' }}
                  asChild
                >
                  <a
                    href="https://drive.google.com/drive/folders/1ok8F_aZrxVEzm95nGsa4EyJP8MJHgibi?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-5 w-5" />
                    View Full Portfolio
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Track List */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: '#f97316' }}>Featured Tracks</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {tracks.map((track) => (
              <Card
                key={track.id}
                className={`transition-all hover:scale-[1.02] hover:shadow-xl border-2 ${
                  currentTrack === track.id ? '' : ''
                }`}
                style={{
                  borderColor: currentTrack === track.id ? track.color : `${track.color}30`,
                  backgroundColor: currentTrack === track.id ? `${track.color}10` : ''
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Play button */}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => togglePlay(track.id)}
                      className={`flex-shrink-0 border-2 hover:scale-110 transition-all ${
                        currentTrack === track.id && isPlaying
                          ? 'text-white'
                          : ''
                      }`}
                      style={{
                        borderColor: track.color,
                        backgroundColor: currentTrack === track.id && isPlaying ? track.color : ''
                      }}
                    >
                      {currentTrack === track.id && isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5 ml-0.5" />
                      )}
                    </Button>

                    <div className="flex-grow min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-base text-foreground/90">{track.title}</h4>
                        <Badge className="flex-shrink-0 text-white" style={{ backgroundColor: track.color }}>
                          {track.genre}
                        </Badge>
                      </div>
                      <p className="text-sm text-foreground/70 mb-2">
                        {track.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground/60">
                          {track.duration}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="h-8 transition-all hover:scale-105"
                        >
                          <a
                            href={track.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Download className="mr-1 h-3.5 w-3.5" />
                            Download
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
