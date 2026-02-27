import { ArrowRight, Play, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToFeatures = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-DEFAULT/60 to-navy-deep/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/60 via-transparent to-navy-deep/60" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 z-0 grid-bg opacity-50" />

      {/* Animated chart lines decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <svg className="absolute bottom-0 left-0 w-full h-64 opacity-10" viewBox="0 0 1440 256" preserveAspectRatio="none">
          <polyline
            points="0,200 120,180 240,190 360,140 480,160 600,100 720,120 840,80 960,100 1080,60 1200,80 1320,40 1440,60"
            fill="none"
            stroke="oklch(0.72 0.19 145)"
            strokeWidth="2"
          />
          <polyline
            points="0,220 120,210 240,215 360,180 480,195 600,150 720,165 840,130 960,145 1080,110 1200,125 1320,90 1440,105"
            fill="none"
            stroke="oklch(0.78 0.18 85)"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
        </svg>

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-green-DEFAULT/5 blur-3xl animate-float" />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-gold-DEFAULT/5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 rounded-full bg-green-DEFAULT/4 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-DEFAULT/30 bg-green-muted mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-DEFAULT animate-pulse-glow" />
          <span className="text-sm font-medium text-green-DEFAULT">Live Markets · Real-Time Data</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Trade Smarter.
          <br />
          <span className="text-gradient-green">Move Faster.</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          The professional-grade platform built for active traders who demand
          <span className="text-foreground font-medium"> precision</span>,
          <span className="text-foreground font-medium"> speed</span>, and
          <span className="text-foreground font-medium"> edge</span> in every market condition.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button
            onClick={scrollToContact}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-green-DEFAULT text-navy-deep font-bold text-base hover:bg-green-light transition-all duration-200 glow-green shadow-green-glow"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={scrollToFeatures}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl border border-navy-border bg-navy-light/30 text-foreground font-semibold text-base hover:border-green-DEFAULT/40 hover:bg-navy-light/50 transition-all duration-200 backdrop-blur-sm"
          >
            <Play className="w-4 h-4 text-green-DEFAULT" />
            Watch Demo
          </button>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { value: '10K+', label: 'Active Traders' },
            { value: '$500M+', label: 'Volume Traded' },
            { value: '99.9%', label: 'Uptime' },
            { value: '4.9★', label: 'User Rating' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="font-display font-bold text-foreground">{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToFeatures}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors animate-float"
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </button>
    </section>
  );
}
