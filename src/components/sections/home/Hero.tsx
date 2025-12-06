'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'The social infrastructure for modern teams',
  subtitle:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  demoText: 'Watch demo',
  features: ['Omnichannel composer', 'Smart queue optimization', 'Real-time collaboration'],
  trustedByText: 'Trusted by modern teams',
  companies: ['Stripe', 'Linear', 'Vercel'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground relative overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:20px_20px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          {/* Main content */}
          <div className="max-w-4xl mx-auto text-center">
            <div
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.1]">
                <span data-editable="title">{config.title}</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-medium rounded-md transition-all duration-200"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-base font-medium rounded-md transition-all duration-200"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>

            {/* Animated UI Preview */}
            <div
              className={`transition-all duration-1000 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <Card className="bg-card text-card-foreground border-border shadow-sm max-w-2xl mx-auto p-8 mb-16">
                <div className="space-y-6">
                  {/* Mock composer interface */}
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    <span data-editable="demoText">{config.demoText}</span>
                  </div>

                  <div className="bg-muted rounded-lg p-4 text-left">
                    <div className="text-sm text-muted-foreground mb-2">
                      Compose once, publish everywhere
                    </div>
                    <div className="bg-background rounded border border-border p-3 text-foreground">
                      Launching our new infrastructure today. Built for scale.
                    </div>
                  </div>

                  {/* Platform indicators */}
                  <div className="flex justify-center gap-2">
                    {['X', 'LinkedIn', 'Meta'].map((platform, idx) => (
                      <div
                        key={platform}
                        className={`w-8 h-8 rounded-full border border-border flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                          idx <= activeFeature
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {platform.charAt(0)}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* Features list */}
            <div
              className={`transition-all duration-1000 delay-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm text-muted-foreground mb-12">
                {config.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Trusted by */}
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4 font-medium">
                  <span data-editable="trustedByText">{config.trustedByText}</span>
                </p>
                <div className="flex justify-center items-center gap-8 opacity-40">
                  {config.companies.map((company, idx) => (
                    <div key={idx} className="text-sm font-medium text-foreground">
                      <span data-editable={`companies[${idx}]`}>{company}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
