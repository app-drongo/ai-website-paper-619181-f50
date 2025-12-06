'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Paper',
  tagline: 'The social infrastructure for modern teams',
  description: 'Engineered for output. Automated publishing for the modern web.',
  location: 'Designed in San Francisco',

  // Company Links
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Security', href: '/security' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'Twitter', href: 'https://twitter.com/paper', icon: 'twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/paper', icon: 'linkedin' },
  ],

  // CTA
  ctaText: 'Start for free',
  ctaHref: '/signup',

  // Legal
  copyrightText: '© 2024 Paper. All rights reserved.',

  // Colors from PRD
  backgroundColor: '#111111',
  textColor: '#FFFFFF',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer
      id="footer"
      className="bg-[#111111] text-white relative overflow-hidden"
      style={{
        backgroundColor: config.backgroundColor,
        color: config.textColor,
        minHeight: '50vh',
      }}
    >
      {/* Subtle geometric pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Section - Brand */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-medium tracking-tight">
                  <span data-editable="companyName">{config.companyName}</span>
                </h2>
                <p className="text-sm text-muted-foreground opacity-60">
                  <span data-editable="location">{config.location}</span>
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-lg font-medium leading-relaxed">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                <p className="text-muted-foreground opacity-80 leading-relaxed max-w-md">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigation(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  className="p-2 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200"
                  aria-label={`Visit our ${social.platform}`}
                >
                  {renderSocialIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>

          {/* Center Section - Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {/* Company Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium uppercase tracking-wider opacity-60">Company</h3>
              <nav className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="block text-sm text-muted-foreground hover:text-white transition-colors duration-200 text-left"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Legal Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium uppercase tracking-wider opacity-60">Legal</h3>
              <nav className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="block text-sm text-muted-foreground hover:text-white transition-colors duration-200 text-left"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Right Section - CTA */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <Button
              onClick={() => handleNavigation(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-white text-black hover:bg-white/90 border-0 rounded-md px-8 py-3 font-medium transition-all duration-200 w-full lg:w-auto"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8">
          <Separator className="bg-white/10 mb-8" />
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-muted-foreground opacity-60">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
