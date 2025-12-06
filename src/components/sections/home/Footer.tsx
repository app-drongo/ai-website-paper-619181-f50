'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Paper',
  tagline: 'The social infrastructure for modern teams',
  description: 'Engineered for output. Automated publishing for the modern web.',
  location: 'Designed in San Francisco',
  legalText: '© 2024 Paper. All rights reserved.',
  backgroundColor: '#111111',
  textColor: '#FFFFFF',

  // Company Links
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ],

  // Product Links
  productLinks: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'API', href: '/api' },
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
    { platform: 'GitHub', href: 'https://github.com/paper', icon: 'github' },
  ],

  // CTA
  ctaText: 'Start for free',
  ctaHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'github':
        return <Github className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <footer
      id="footer"
      className="bg-[#111111] text-white relative overflow-hidden"
      style={{ backgroundColor: config.backgroundColor, color: config.textColor }}
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwMDAwMCIvPgo8L3N2Zz4K')] bg-repeat" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Section - Brand */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-medium tracking-tight">
                <span data-editable="companyName">{config.companyName}</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed max-w-md">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            <div className="space-y-6">
              <Button
                onClick={() => navigate(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-base font-medium rounded-md transition-colors"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>

              <p className="text-sm text-gray-400 font-medium tracking-wide">
                <span data-editable="location">{config.location}</span>
              </p>
            </div>
          </div>

          {/* Right Section - Links */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12">
              {/* Product */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">
                  Product
                </h3>
                <ul className="space-y-3">
                  {config.productLinks.map((link, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => navigate(link.href)}
                        data-editable-href={`productLinks[${idx}].href`}
                        data-href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">
                  Company
                </h3>
                <ul className="space-y-3">
                  {config.companyLinks.map((link, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => navigate(link.href)}
                        data-editable-href={`companyLinks[${idx}].href`}
                        data-href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">
                  Legal
                </h3>
                <ul className="space-y-3">
                  {config.legalLinks.map((link, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => navigate(link.href)}
                        data-editable-href={`legalLinks[${idx}].href`}
                        data-href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">
                  Connect
                </h3>
                <div className="flex flex-col space-y-3">
                  {config.socialLinks.map((social, idx) => (
                    <button
                      key={idx}
                      onClick={() => navigate(social.href)}
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                      className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors group"
                    >
                      <span className="group-hover:scale-110 transition-transform">
                        {getSocialIcon(social.icon)}
                      </span>
                      <span data-editable={`socialLinks[${idx}].platform`} className="text-sm">
                        {social.platform}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-gray-800" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-gray-400">
            <span data-editable="legalText">{config.legalText}</span>
          </p>
          <p className="text-sm text-gray-500 italic">
            <span data-editable="tagline">{config.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
