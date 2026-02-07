'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Smartphone, Globe, Database, Cpu, ShoppingBag, FileText } from 'lucide-react';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'Modern, dark-themed personal portfolio showcasing development, DJ, and music production work with smooth animations and responsive design.',
    technologies: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    icon: Globe,
    link: '#',
    github: '#',
    category: 'Web Development',
    color: '#06b6d4',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management, secure payments, and admin dashboard.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    icon: ShoppingBag,
    link: '#',
    github: '#',
    category: 'Full Stack',
    color: '#d946ef',
  },
  {
    title: 'Mobile App MVP',
    description: 'Cross-platform mobile application with offline capabilities, push notifications, and seamless user experience.',
    technologies: ['React Native', 'Firebase', 'Redux', 'Expo'],
    icon: Smartphone,
    link: '#',
    github: '#',
    category: 'Mobile Development',
    color: '#8b5cf6',
  },
  {
    title: 'Data Analytics Dashboard',
    description: 'Interactive dashboard with real-time data visualization, custom reports, and automated insights generation.',
    technologies: ['Next.js', 'D3.js', 'Prisma', 'PostgreSQL'],
    icon: Database,
    link: '#',
    github: '#',
    category: 'Data Visualization',
    color: '#f97316',
  },
  {
    title: 'API Gateway Service',
    description: 'High-performance API gateway with rate limiting, caching, authentication, and monitoring capabilities.',
    technologies: ['Node.js', 'Redis', 'Express', 'Docker'],
    icon: Cpu,
    link: '#',
    github: '#',
    category: 'Backend',
    color: '#ec4899',
  },
  {
    title: 'CMS Solution',
    description: 'Headless content management system with rich text editor, media management, and multi-language support.',
    technologies: ['Next.js', 'Sanity', 'Vercel', 'AWS S3'],
    icon: FileText,
    link: '#',
    github: '#',
    category: 'Full Stack',
    color: '#10b981',
  },
];

export default function DevelopmentSection() {
  return (
    <section id="development" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#06b6d4' }}>
            Programming & Website Portfolio
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A selection of web applications and software projects demonstrating technical expertise and creative problem-solving
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <Card
                key={project.title}
                className="group hover:scale-[1.03] transition-all duration-300 hover:shadow-xl flex flex-col border-2"
                style={{ borderColor: `${project.color}30` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-lg"
                      style={{ backgroundColor: project.color }}
                    >
                      <ProjectIcon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full text-white" style={{ backgroundColor: project.color }}>
                      {project.category}
                    </span>
                  </div>
                  <CardTitle className="text-xl mb-2" style={{ color: project.color }}>
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base text-foreground/80">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-2 py-1 rounded-md transition-all cursor-default hover:scale-105"
                        style={{ backgroundColor: `${project.color}15`, borderColor: `${project.color}30` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3">
                  <Button
                    className="flex-1 text-white font-semibold transition-all hover:scale-105"
                    style={{ background: project.color }}
                    asChild
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="border-2 transition-all hover:scale-110"
                    style={{ borderColor: `${project.color}40` }}
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" style={{ color: project.color }} />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
