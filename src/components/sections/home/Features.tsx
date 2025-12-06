'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, BarChart3, Users, Clock, Globe } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Engineered for output',
  subtitle: "Infrastructure-grade features that scale with your team's ambitions",
  ctaText: 'Start for free',
  ctaHref: '/signup',
  features: [
    {
      id: 'omnichannel',
      icon: 'Globe',
      title: 'Omnichannel Composer',
      description:
        "Write once, publish everywhere. Adaptive composition automatically formats your content for each platform's native constraints.",
      highlight: '12+ platforms',
    },
    {
      id: 'approval',
      icon: 'Users',
      title: 'Approval Workflows',
      description:
        'Built for teams. Frictionless collaboration with real-time review cycles and granular permission controls.',
      highlight: 'Zero friction',
    },
    {
      id: 'timing',
      icon: 'Clock',
      title: 'Smart Queues',
      description:
        'Algorithmic timing optimization. We analyze audience behavior patterns to schedule posts when engagement peaks.',
      highlight: 'AI-powered',
    },
    {
      id: 'analytics',
      icon: 'BarChart3',
      title: 'Performance Analytics',
      description:
        'Data enrichment across all channels. Track reach, engagement, and conversion with unified reporting infrastructure.',
      highlight: 'Real-time',
    },
    {
      id: 'security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'SOC 2 compliant infrastructure with end-to-end encryption. Your content and data remain secure at scale.',
      highlight: 'SOC 2 Type II',
    },
    {
      id: 'automation',
      icon: 'Zap',
      title: 'Workflow Automation',
      description:
        'Reduce manual overhead with intelligent automation. From content curation to posting schedules, let the system work.',
      highlight: '90% time saved',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Globe,
      Users,
      Clock,
      BarChart3,
      Shield,
      Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Globe;
    return <IconComponent className="w-6 h-6" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-muted/30 text-foreground py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className={`bg-card border-border/50 hover:border-border transition-all duration-500 group ${
                idx === 0 ? 'lg:col-span-2' : ''
              } ${idx === 3 ? 'lg:col-span-2' : ''}`}
            >
              <CardContent className="p-8 h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-muted rounded-lg border border-border/30 group-hover:bg-accent transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                    <span data-editable={`features[${idx}].highlight`}>{feature.highlight}</span>
                  </div>
                </div>

                <h3 className="text-xl font-medium mb-4 text-foreground">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed flex-grow">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-lg font-medium group"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>
      </div>
    </section>
  );
}
