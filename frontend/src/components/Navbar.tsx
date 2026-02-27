import { useState, useEffect } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Stats', href: '#stats' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-DEFAULT/95 backdrop-blur-md border-b border-navy-border shadow-card'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative w-9 h-9 rounded-lg bg-green-muted border border-green-DEFAULT/30 flex items-center justify-center group-hover:border-green-DEFAULT/60 transition-colors">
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
            <span className="font-display font-700 text-lg text-foreground">
              ActiveTrader<span className="text-gradient-green"> Pro</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-navy-light/50"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
              Log In
            </button>
            <button
              onClick={() => handleNavClick('#contact')}
              className="px-5 py-2.5 rounded-lg bg-green-DEFAULT text-navy-deep font-semibold text-sm hover:bg-green-light transition-all duration-200 glow-green"
            >
              Sign Up Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-navy-light/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-navy-border bg-navy-DEFAULT/98 backdrop-blur-md">
            <div className="px-2 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-navy-light/50 rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 pb-1 px-4 flex flex-col gap-2">
                <button className="w-full py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground border border-navy-border rounded-lg transition-colors">
                  Log In
                </button>
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="w-full py-2.5 rounded-lg bg-green-DEFAULT text-navy-deep font-semibold text-sm hover:bg-green-light transition-all"
                >
                  Sign Up Free
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
