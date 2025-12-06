'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  title: 'The social infrastructure for modern teams',
  subtitle: 'Transparent pricing. No hidden fees. Scale as you grow.',
  billingToggle: {
    monthly: 'Monthly',
    yearly: 'Yearly',
  },
  plans: [
    {
      name: 'Starter',
      description: 'For individuals',
      monthlyPrice: 'Free',
      yearlyPrice: 'Free',
      features: [
        '3 social accounts',
        '10 scheduled posts/month',
        'Basic analytics',
        'Community support',
      ],
      ctaText: 'Start for free',
      ctaHref: '/signup',
      popular: false,
    },
    {
      name: 'Growth',
      description: 'For growing teams',
      monthlyPrice: '$29',
      yearlyPrice: '$24',
      features: [
        '15 social accounts',
        'Unlimited scheduled posts',
        'Advanced analytics',
        'Team collaboration',
        'Priority support',
        'Custom branding',
      ],
      ctaText: 'Start trial',
      ctaHref: '/signup?plan=growth',
      popular: true,
    },
    {
      name: 'Agency',
      description: 'For organizations',
      monthlyPrice: '$99',
      yearlyPrice: '$79',
      features: [
        'Unlimited accounts',
        'White-label solution',
        'Advanced approval workflows',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee',
      ],
      ctaText: 'Talk to sales',
      ctaHref: '/contact',
      popular: false,
    },
  ],
  comparisonText: 'Compare full feature set',
  footerText: 'All plans include 14-day free trial. No credit card required.',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(false);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-16">
          <div className="bg-muted p-1 rounded-lg inline-flex">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="billingToggle.monthly">{config.billingToggle.monthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="billingToggle.yearly">{config.billingToggle.yearly}</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative border transition-all duration-300 hover:shadow-lg ${
                plan.popular
                  ? 'border-primary shadow-lg ring-1 ring-primary/20'
                  : 'border-border hover:border-border/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <h3 className="text-xl font-medium mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                <div className="mb-6">
                  <div className="text-4xl font-medium">
                    <span
                      data-editable={`plans[${idx}].${isYearly ? 'yearlyPrice' : 'monthlyPrice'}`}
                    >
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                  </div>
                  {plan.monthlyPrice !== 'Free' && (
                    <div className="text-sm text-muted-foreground mt-1">
                      per month{isYearly && ', billed annually'}
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center">
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 underline underline-offset-4">
            <span data-editable="comparisonText">{config.comparisonText}</span>
          </button>
          <p className="text-sm text-muted-foreground">
            <span data-editable="footerText">{config.footerText}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
