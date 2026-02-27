import { TrendingUp, Heart } from 'lucide-react';
import { SiX, SiLinkedin, SiTelegram } from 'react-icons/si';

const footerLinks = {
  Platform: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Statistics', href: '#stats' },
    { label: 'Contact', href: '#contact' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Trading Academy', href: '#' },
    { label: 'Market News', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Kit', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Risk Disclosure', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'active-trader-pro');

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-navy-deep border-t border-navy-border">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-green-muted border border-green-DEFAULT/30 flex items-center justify-center">
                <img
                  src="/assets/generated/logo-icon.dim_256x256.png"
                  alt="ActiveTrader Pro"
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <TrendingUp className="hidden w-5 h-5 text-green-DEFAULT" />
              </div>
              <span className="font-display font-bold text-base text-foreground">
                ActiveTrader<span className="text-gradient-green"> Pro</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              The professional trading platform built for active traders who demand precision, speed, and edge.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-2">
              {[
                { Icon: SiX, label: 'X (Twitter)' },
                { Icon: SiLinkedin, label: 'LinkedIn' },
                { Icon: SiTelegram, label: 'Telegram' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-navy-mid border border-navy-border flex items-center justify-center text-muted-foreground hover:text-green-DEFAULT hover:border-green-DEFAULT/40 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-sm text-foreground mb-4 tracking-wide uppercase">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider mx-8" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>© {year} ActiveTrader Pro. All rights reserved.</span>
            <span className="hidden sm:inline text-navy-border">·</span>
            <span className="text-xs">Trading involves risk. Past performance is not indicative of future results.</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span>Built with</span>
            <Heart className="w-3 h-3 text-green-DEFAULT fill-green-DEFAULT" />
            <span>using</span>
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-DEFAULT hover:text-green-light transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
