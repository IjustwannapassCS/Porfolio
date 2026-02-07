'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Code2,
  Palette,
  Disc3,
  Music,
  Zap,
  Target,
  Layers,
  Cpu,
  Smartphone,
  Globe,
  Database,
  Headphones,
  Users,
  Lightbulb,
  Settings,
  Monitor,
  GitBranch,
  Terminal,
  Server,
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Development',
    icon: Code2,
    color: '#06b6d4',
    skills: [
      'JavaScript / TypeScript',
      'React / Next.js',
      'Node.js',
      'Python',
      'PostgreSQL / MySQL',
      'MongoDB / Prisma',
      'REST APIs / GraphQL',
      'Git & GitHub',
      'Docker',
      'AWS / Cloud Services',
      'CI/CD Pipelines',
      'Testing (Jest, Cypress)',
    ],
  },
  {
    title: 'Design',
    icon: Palette,
    color: '#ec4899',
    skills: [
      'Figma',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe XD',
      'UI/UX Design',
      'Wireframing',
      'Prototyping',
      'User Research',
      'Design Systems',
      'Color Theory',
      'Typography',
      'Responsive Design',
    ],
  },
  {
    title: 'Music Production',
    icon: Music,
    color: '#8b5cf6',
    skills: [
      'Ableton Live',
      'FL Studio',
      'Logic Pro',
      'Pro Tools',
      'Mixing',
      'Mastering',
      'Sound Design',
      'Beat Making',
      'Sampling',
      'Synthesis',
      'Audio Engineering',
      'Vocal Processing',
    ],
  },
  {
    title: 'DJ Performance',
    icon: Disc3,
    color: '#f97316',
    skills: [
      'Beatmatching',
      'Live Remixing',
      'Crowd Reading',
      'Genre Blending',
      'Set Construction',
      'Equipment Setup',
      'Pioneer DDJ Controllers',
      'rekordbox',
      'Traktor Pro',
      'Live Performance',
      'Event Coordination',
      'Sound System Management',
    ],
  },
];

const coreCompetencies = [
  { name: 'Creative Problem Solving', icon: Lightbulb, color: '#06b6d4' },
  { name: 'Team Collaboration', icon: Users, color: '#d946ef' },
  { name: 'Project Management', icon: Target, color: '#8b5cf6' },
  { name: 'Technical Innovation', icon: Cpu, color: '#ec4899' },
  { name: 'User-Centric Thinking', icon: Smartphone, color: '#f97316' },
  { name: 'Performance Optimization', icon: Zap, color: '#10b981' },
  { name: 'Cross-Platform Development', icon: Globe, color: '#06b6d4' },
  { name: 'Data Analysis', icon: Database, color: '#d946ef' },
];

export default function CreativeSkillsSection() {
  return (
    <section id="creative" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl float-animation opacity-10" style={{ backgroundColor: '#8b5cf6' }} />
        <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] rounded-full blur-3xl float-animation opacity-10" style={{ animationDelay: '2s', backgroundColor: '#d946ef' }} />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#06b6d4' }}>
            Creative Skills Overview
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A diverse skill set spanning development, design, music production, and performance
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <Card
                key={category.title}
                className="hover:scale-[1.02] transition-all duration-300 hover:shadow-xl border-2"
                style={{ borderColor: `${category.color}30` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-lg shadow-lg hover:scale-110 transition-transform`}
                      style={{ backgroundColor: category.color }}
                    >
                      <CategoryIcon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold" style={{ color: category.color }}>
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        className="text-sm py-2 px-3 justify-center hover:scale-105 transition-all cursor-default"
                        style={{
                          backgroundColor: `${category.color}15`,
                          borderColor: `${category.color}30`,
                          color: category.color
                        }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Core Competencies */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ color: '#ec4899' }}>Core Competencies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {coreCompetencies.map((competency) => {
              const CompetencyIcon = competency.icon;
              return (
                <Card
                  key={competency.name}
                  className="text-center hover:scale-105 transition-all duration-300 hover:shadow-xl border-2"
                  style={{ borderColor: `${competency.color}30` }}
                >
                  <CardContent className="p-6">
                    <div
                      className={`p-4 rounded-xl w-fit mx-auto mb-3 shadow-lg hover:scale-110 transition-transform`}
                      style={{ backgroundColor: competency.color }}
                    >
                      <CompetencyIcon className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-foreground/90">{competency.name}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
