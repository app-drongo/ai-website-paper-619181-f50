'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_INTEGRATIONS = {
  title: 'The Universal API for Content',
  subtitle:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  ctaText: 'View All Integrations',
  ctaHref: '/integrations',
  platforms: [
    { name: 'Twitter', status: 'Active', category: 'Social' },
    { name: 'LinkedIn', status: 'Active', category: 'Professional' },
    { name: 'Instagram', status: 'Active', category: 'Visual' },
    { name: 'TikTok', status: 'Active', category: 'Video' },
    { name: 'YouTube', status: 'Active', category: 'Video' },
    { name: 'Facebook', status: 'Active', category: 'Social' },
    { name: 'Pinterest', status: 'Active', category: 'Visual' },
    { name: 'Threads', status: 'Active', category: 'Social' },
    { name: 'Discord', status: 'Beta', category: 'Community' },
    { name: 'Slack', status: 'Beta', category: 'Workspace' },
    { name: 'Telegram', status: 'Coming Soon', category: 'Messaging' },
    { name: 'WhatsApp', status: 'Coming Soon', category: 'Messaging' },
  ],
  features: [
    {
      icon: 'Zap',
      title: 'Real-time Sync',
      description: 'Instant synchronization across all connected platforms with zero latency.',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'OAuth 2.0 authentication with encrypted token storage and audit trails.',
    },
    {
      icon: 'Globe',
      title: 'Global Infrastructure',
      description: 'Distributed API endpoints ensure 99.9% uptime across all regions.',
    },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();
  const [animatedPlatforms, setAnimatedPlatforms] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * config.platforms.length);
      setAnimatedPlatforms(prev => [...prev.slice(-2), randomIndex]);
    }, 2000);

    return () => clearInterval(interval);
  }, [config.platforms.length]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-accent text-accent-foreground';
      case 'Beta':
        return 'bg-secondary text-secondary-foreground';
      case 'Coming Soon':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return Zap;
      case 'Shield':
        return Shield;
      case 'Globe':
        return Globe;
      default:
        return Zap;
    }
  };

  return (
    <section id="integrations" className="bg-background text-foreground py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Integration Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
            {config.platforms.map((platform, idx) => {
              const IconComponent = getIconComponent('Globe');
              const isAnimated = animatedPlatforms.includes(idx);

              return (
                <Card
                  key={idx}
                  className={`border-border bg-card text-card-foreground transition-all duration-500 hover:bg-accent hover:text-accent-foreground ${
                    isAnimated ? 'ring-2 ring-ring' : ''
                  }`}
                >
                  <CardContent className="p-4 text-center">
                    <div className="w-8 h-8 mx-auto mb-3 bg-muted rounded-lg flex items-center justify-center">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-medium text-sm mb-2">
                      <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                    </h3>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${getStatusColor(platform.status)}`}
                    >
                      <span data-editable={`platforms[${idx}].status`}>{platform.status}</span>
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button
              onClick={() => navigate(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {config.features.map((feature, idx) => {
            const IconComponent = getIconComponent(feature.icon);

            return (
              <Card key={idx} className="border-border bg-card text-card-foreground">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-4">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
