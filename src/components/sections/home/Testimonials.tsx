'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'Trusted by modern teams',
  subtitle: 'Paper has completely silenced the chaos of our Monday mornings.',
  testimonials: [
    {
      id: '1',
      quote:
        'Paper has completely silenced the chaos of our Monday mornings. The approval workflow is seamless and the multi-platform publishing just works.',
      author: 'Sarah Chen',
      role: 'Head of Growth',
      company: 'Basecamp',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      initials: 'SC',
    },
    {
      id: '2',
      quote:
        'The infrastructure approach to social media is exactly what we needed. No more context switching between platforms or missed posts.',
      author: 'Marcus Rodriguez',
      role: 'Creative Director',
      company: 'Linear',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      initials: 'MR',
    },
    {
      id: '3',
      quote:
        'Finally, a tool that feels like it was built by engineers for professionals. The algorithmic timing feature alone has increased our engagement by 40%.',
      author: 'Emma Thompson',
      role: 'Social Media Lead',
      company: 'Stripe',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      initials: 'ET',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('testimonials');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(prev => (prev - 1 + config.testimonials.length) % config.testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Main Testimonial Card */}
          <div
            className={`transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Card className="bg-card border-border shadow-sm max-w-4xl mx-auto">
              <CardContent className="p-12 sm:p-16 lg:p-20 text-center">
                {/* Quote Icon */}
                <div className="mb-8">
                  <Quote className="w-8 h-8 text-muted-foreground mx-auto opacity-40" />
                </div>

                {/* Quote Text */}
                <blockquote className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-foreground mb-12 font-serif italic">
                  <span data-editable={`testimonials[${currentIndex}].quote`}>
                    "{config.testimonials[currentIndex].quote}"
                  </span>
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-border">
                    <AvatarImage
                      src={config.testimonials[currentIndex].avatar}
                      alt={config.testimonials[currentIndex].author}
                      data-editable-src={`testimonials[${currentIndex}].avatar`}
                    />
                    <AvatarFallback className="bg-muted text-muted-foreground font-medium">
                      <span data-editable={`testimonials[${currentIndex}].initials`}>
                        {config.testimonials[currentIndex].initials}
                      </span>
                    </AvatarFallback>
                  </Avatar>

                  <div className="text-center sm:text-left">
                    <div className="font-medium text-foreground">
                      <span data-editable={`testimonials[${currentIndex}].author`}>
                        {config.testimonials[currentIndex].author}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${currentIndex}].role`}>
                        {config.testimonials[currentIndex].role}
                      </span>
                      {' at '}
                      <span data-editable={`testimonials[${currentIndex}].company`}>
                        {config.testimonials[currentIndex].company}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center mt-12 gap-8">
            {/* Previous Button */}
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full border border-border bg-background hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {config.testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentIndex
                      ? 'bg-foreground w-8'
                      : 'bg-border hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full border border-border bg-background hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent-foreground" />
            </button>
          </div>
        </div>

        {/* Subtle Background Texture */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </section>
  );
}
