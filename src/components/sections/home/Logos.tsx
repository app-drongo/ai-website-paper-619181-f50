'use client';

import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';

const DEFAULT_LOGOS = {
  title: 'Trusted by modern teams',
  subtitle: "Infrastructure-grade reliability for the world's most demanding organizations",
  logos: [
    {
      name: 'Stripe',
      logoUrl:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop&auto=format',
      width: 120,
      height: 40,
    },
    {
      name: 'Linear',
      logoUrl:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop&auto=format',
      width: 100,
      height: 40,
    },
    {
      name: 'Vercel',
      logoUrl:
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=80&fit=crop&auto=format',
      width: 110,
      height: 40,
    },
    {
      name: 'Notion',
      logoUrl:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop&auto=format',
      width: 130,
      height: 40,
    },
    {
      name: 'Figma',
      logoUrl:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop&auto=format',
      width: 90,
      height: 40,
    },
    {
      name: 'GitHub',
      logoUrl:
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=80&fit=crop&auto=format',
      width: 115,
      height: 40,
    },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('logos');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="logos" className="bg-muted/30 text-foreground py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Logos Grid */}
        <div className="relative">
          {/* Background texture overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none" />

          <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
            <div className="p-8 lg:p-12">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 items-center justify-items-center">
                {config.logos.map((logo, idx) => (
                  <div
                    key={idx}
                    className={`
                      group relative transition-all duration-700 ease-out
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                    `}
                    style={{
                      transitionDelay: `${idx * 100}ms`,
                    }}
                  >
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={logo.logoUrl}
                        alt={`${logo.name} logo`}
                        width={logo.width}
                        height={logo.height}
                        data-editable-src={`logos[${idx}].logoUrl`}
                        className="
                          w-auto h-10 object-contain
                          filter grayscale opacity-40
                          group-hover:grayscale-0 group-hover:opacity-100
                          transition-all duration-500 ease-out
                          transform group-hover:scale-105
                        "
                      />

                      {/* Hover glow effect */}
                      <div
                        className="
                        absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 
                        opacity-0 group-hover:opacity-100 
                        transition-opacity duration-500 ease-out
                        rounded-lg
                      "
                      />
                    </div>

                    {/* Company name for accessibility */}
                    <span className="sr-only" data-editable={`logos[${idx}].name`}>
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Infinite scroll marquee for mobile */}
          <div className="mt-12 lg:hidden">
            <div className="relative overflow-hidden">
              <div className="flex animate-marquee space-x-8">
                {[...config.logos, ...config.logos].map((logo, idx) => (
                  <div key={`marquee-${idx}`} className="flex-shrink-0 opacity-30">
                    <img
                      src={logo.logoUrl}
                      alt={`${logo.name} logo`}
                      width={logo.width}
                      height={logo.height}
                      className="w-auto h-8 object-contain filter grayscale"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Subtle metrics */}
        <div className="mt-16 lg:mt-20 text-center">
          <div className="inline-flex items-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>99.9% uptime</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span>12+ platforms</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span>Enterprise ready</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
