'use client';

import {
  Code2,
  Palette,
  Music,
  Disc3,
  Zap,
  FileCode,
  GitBranch,
  Database,
  Figma,
  Layers,
  Headphones,
  Speaker,
  Radio,
  Calendar,
  Clock,
  Target,
  Cpu,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const toolCategories = [
  {
    title: 'Development',
    icon: Code2,
    color: '#06b6d4',
    tools: [
      { name: 'React/Next.js', icon: FileCode },
      { name: 'TypeScript', icon: Code2 },
      { name: 'Git', icon: GitBranch },
      { name: 'Prisma', icon: Database },
      { name: 'Tailwind CSS', icon: Layers },
    ],
  },
  {
    title: 'Design',
    icon: Palette,
    color: '#ec4899',
    tools: [
      { name: 'Figma', icon: Figma },
      { name: 'Adobe CC', icon: Palette },
      { name: 'UI/UX', icon: Layers },
      { name: 'Prototyping', icon: Zap },
    ],
  },
  {
    title: 'Audio',
    icon: Music,
    color: '#8b5cf6',
    tools: [
      { name: 'Adobe Audition', icon: Headphones },
      { name: 'FL Studio', icon: Speaker },
      { name: 'Soundcloud', icon: Music },
      { name: 'Spotify', icon: Headphones },
    ],
  },
  {
    title: 'DJ Gear',
    icon: Disc3,
    color: '#f97316',
    tools: [
      { name: 'Hercules Inpulse 300 MK2', icon: Disc3 },
      { name: 'Serato DJ Pro', icon: Radio },
      { name: 'Controllers', icon: Speaker },
      { name: 'Mixers', icon: Cpu },
    ],
  },
  {
    title: 'Productivity',
    icon: Zap,
    color: '#10b981',
    tools: [
      { name: 'Notion', icon: Target },
      { name: 'VS Code', icon: FileCode },
      { name: 'Calendar', icon: Calendar },
      { name: 'Time Mgmt', icon: Clock },
    ],
  },
];

export default function ToolsSection() {
  return (
    <section id="tools" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#d946ef' }}>
            Tools & Technologies
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A comprehensive toolkit for development, design, music production, and DJ performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {toolCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <Card
                key={category.title}
                className="border-2 hover:scale-105 transition-all duration-300"
                style={{ borderColor: `${category.color}30` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-lg"
                      style={{ backgroundColor: category.color }}
                    >
                      <CategoryIcon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold" style={{ color: category.color }}>
                      {category.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {category.tools.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <div
                          key={tool.name}
                          className="flex items-center gap-2 p-3 rounded-lg hover:bg-foreground/5 transition-all group-hover:translate-x-1 border"
                          style={{ borderColor: `${category.color}20` }}
                        >
                          <ToolIcon className="h-4 w-4 flex-shrink-0" style={{ color: category.color }} />
                          <span className="text-sm font-medium">{tool.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
