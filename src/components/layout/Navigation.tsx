'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logoText: 'Paper',
  logoSubtext: 'Infrastructure',
  navItems: [
    { label: 'Product', href: '#features' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Pricing', href: '#pricing' },
  ],
  ctaText: 'Start Free',
  ctaHref: '#signup',
  secondaryCtaText: 'Features',
  secondaryCtaHref: '#features',
  tertiaryCtaText: 'Testimonials',
  tertiaryCtaHref: '#testimonials',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="bg-background text-foreground border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex flex-col">
              <span
                className="text-lg font-medium text-foreground tracking-tight"
                data-editable="logoText"
              >
                {config.logoText}
              </span>
              <span
                className="text-xs text-muted-foreground uppercase tracking-wider"
                data-editable="logoSubtext"
              >
                {config.logoSubtext}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {config.navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-editable-href={`navItems[${idx}].href`}
                data-href={item.href}
              >
                <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavClick(config.secondaryCtaHref)}
              className="text-sm text-muted-foreground hover:text-foreground"
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavClick(config.tertiaryCtaHref)}
              className="text-sm text-muted-foreground hover:text-foreground"
              data-editable-href="tertiaryCtaHref"
              data-href={config.tertiaryCtaHref}
            >
              <span data-editable="tertiaryCtaText">{config.tertiaryCtaText}</span>
            </Button>
            <Button
              size="sm"
              onClick={() => handleNavClick(config.ctaHref)}
              className="bg-foreground text-background hover:bg-foreground/90 border border-border"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-border">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center space-x-2 pb-4 border-b border-border">
                    <div className="flex flex-col">
                      <span
                        className="text-lg font-medium text-foreground tracking-tight"
                        data-editable="logoText"
                      >
                        {config.logoText}
                      </span>
                      <span
                        className="text-xs text-muted-foreground uppercase tracking-wider"
                        data-editable="logoSubtext"
                      >
                        {config.logoSubtext}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex flex-col space-y-4">
                    {config.navItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href)}
                        className="text-left text-foreground hover:text-muted-foreground transition-colors duration-200 py-2"
                        data-editable-href={`navItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Mobile CTAs */}
                  <div className="flex flex-col space-y-3 pt-4 border-t border-border">
                    <Button
                      variant="ghost"
                      onClick={() => handleNavClick(config.secondaryCtaHref)}
                      className="justify-start text-muted-foreground hover:text-foreground"
                      data-editable-href="secondaryCtaHref"
                      data-href={config.secondaryCtaHref}
                    >
                      <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavClick(config.tertiaryCtaHref)}
                      className="justify-start text-muted-foreground hover:text-foreground"
                      data-editable-href="tertiaryCtaHref"
                      data-href={config.tertiaryCtaHref}
                    >
                      <span data-editable="tertiaryCtaText">{config.tertiaryCtaText}</span>
                    </Button>
                    <Button
                      onClick={() => handleNavClick(config.ctaHref)}
                      className="bg-foreground text-background hover:bg-foreground/90 border border-border"
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
