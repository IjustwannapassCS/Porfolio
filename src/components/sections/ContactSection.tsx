'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, MapPin, Instagram, Linkedin, Github, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast({
          title: 'Success!',
          description: 'Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full blur-3xl float-animation opacity-10" style={{ backgroundColor: '#d946ef' }} />
        <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] rounded-full blur-3xl float-animation opacity-10" style={{ animationDelay: '2s', backgroundColor: '#ec4899' }} />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#06b6d4' }}>
            Get In Touch
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Have a project in mind? Let's create something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-2 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl" style={{ borderColor: '#d946ef' }}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: '#d946ef' }}>
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-semibold" style={{ color: '#d946ef' }}>
                    Let's Connect
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl hover:translate-x-1 transition-all" style={{ backgroundColor: 'rgba(217, 70, 239, 0.05)' }}>
                  <div className="p-2 rounded-lg" style={{ backgroundColor: '#d946ef' }}>
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Email</h4>
                    <p className="text-foreground/80">Carlosbautista050401@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl hover:translate-x-1 transition-all" style={{ backgroundColor: 'rgba(139, 92, 246, 0.05)' }}>
                  <div className="p-2 rounded-lg" style={{ backgroundColor: '#8b5cf6' }}>
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Location</h4>
                    <p className="text-foreground/80">Available for remote & in-person projects</p>
                  </div>
                </div>

                <div className="pt-4 border-t" style={{ borderColor: '#d946ef30' }}>
                  <h4 className="font-semibold mb-4 text-foreground">Follow Me</h4>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="gap-2 border-2 hover:scale-105 transition-all"
                      style={{ borderColor: '#f97316' }}
                    >
                      <a
                        href="https://www.instagram.com/kojic_san/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="gap-2 border-2 hover:scale-105 transition-all"
                      style={{ borderColor: '#ec4899' }}
                    >
                      <a
                        href="https://linkedin.com/in/carlos-miguel-bautista-947784242/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="gap-2 border-2 hover:scale-105 transition-all"
                      style={{ borderColor: '#06b6d4' }}
                    >
                      <a
                        href="https://github.com/MiguelLearningAI"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(217, 70, 239, 0.05)' }}>
                  <p className="text-sm text-foreground/80">
                    <span className="font-semibold" style={{ color: '#d946ef' }}>Quick response time:</span>{' '}
                    Usually within 24-48 hours
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="border-2 hover:scale-[1.01] transition-all duration-300 hover:shadow-xl" style={{ borderColor: '#8b5cf6' }}>
            <CardHeader>
              <CardTitle className="text-2xl font-semibold" style={{ color: '#8b5cf6' }}>
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 rounded-full mb-4" style={{ backgroundColor: '#06b6d4' }}>
                    <CheckCircle className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#06b6d4' }}>Message Sent!</h3>
                  <p className="text-foreground/80">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12 border-2 transition-all focus:scale-[1.01]"
                      style={{ borderColor: '#8b5cf640' }}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="h-12 border-2 transition-all focus:scale-[1.01]"
                      style={{ borderColor: '#ec489940' }}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground font-medium">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="resize-none border-2 transition-all focus:scale-[1.01]"
                      style={{ borderColor: '#f9731640' }}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-white font-semibold hover:scale-105 transition-all"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #d946ef)' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
