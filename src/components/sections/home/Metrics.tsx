'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Calendar, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_METRICS = {
  title: 'Performance Analytics',
  subtitle: 'Real-time insights across all channels',
  description:
    'Monitor engagement, reach, and conversion metrics with precision timing algorithms and cross-platform synchronization.',
  ctaText: 'View Full Analytics',
  ctaHref: '/analytics',
  metrics: [
    {
      id: 'reach',
      label: 'Total Reach',
      value: '2.4M',
      change: '+12.3%',
      trend: 'up',
      icon: 'users',
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: '8.7%',
      change: '+2.1%',
      trend: 'up',
      icon: 'trending-up',
    },
    {
      id: 'posts',
      label: 'Posts Scheduled',
      value: '147',
      change: '+23',
      trend: 'up',
      icon: 'calendar',
    },
  ],
  platforms: [
    { name: 'LinkedIn', posts: 42, engagement: '9.2%' },
    { name: 'Twitter', posts: 38, engagement: '7.8%' },
    { name: 'Instagram', posts: 35, engagement: '11.4%' },
  ],
} as const;

type MetricsProps = Partial<typeof DEFAULT_METRICS>;

export default function Metrics(props: MetricsProps) {
  const config = { ...DEFAULT_METRICS, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return <Users className="h-5 w-5" />;
      case 'trending-up':
        return <TrendingUp className="h-5 w-5" />;
      case 'calendar':
        return <Calendar className="h-5 w-5" />;
      default:
        return <BarChart3 className="h-5 w-5" />;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="metrics" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Metrics Grid */}
        <div className="grid gap-6 md:gap-8 mb-12">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {config.metrics.map((metric, idx) => (
              <Card
                key={metric.id}
                className={`bg-card text-card-foreground border-border transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-muted-foreground">{getIcon(metric.icon)}</div>
                    <div className="text-sm text-muted-foreground font-mono">
                      <span data-editable={`metrics[${idx}].change`}>{metric.change}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl lg:text-3xl font-medium tracking-tight">
                      <span data-editable={`metrics[${idx}].value`}>{metric.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wide">
                      <span data-editable={`metrics[${idx}].label`}>{metric.label}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Platform Performance */}
          <Card className="bg-card text-card-foreground border-border">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium">Platform Performance</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCTAClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="border-border hover:bg-accent hover:text-accent-foreground"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>

              <div className="grid gap-4 sm:gap-6">
                {config.platforms.map((platform, idx) => (
                  <div
                    key={platform.name}
                    className="flex items-center justify-between py-3 border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="font-medium">
                        <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                      </span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="text-right">
                        <div className="font-mono">
                          <span data-editable={`platforms[${idx}].posts`}>{platform.posts}</span>
                        </div>
                        <div className="text-xs uppercase tracking-wide">Posts</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono">
                          <span data-editable={`platforms[${idx}].engagement`}>
                            {platform.engagement}
                          </span>
                        </div>
                        <div className="text-xs uppercase tracking-wide">Engagement</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
