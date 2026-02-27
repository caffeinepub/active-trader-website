import {
  BarChart2,
  LineChart,
  Shield,
  Zap,
  Bell,
  PieChart,
  TrendingUp,
  Lock,
} from 'lucide-react';

const features = [
  {
    icon: BarChart2,
    title: 'Real-Time Market Analysis',
    description: 'Access live market data with sub-millisecond latency. Monitor price action, volume, and order flow across all major exchanges simultaneously.',
    color: 'green',
  },
  {
    icon: LineChart,
    title: 'Advanced Charting Tools',
    description: 'Professional-grade charts with 100+ technical indicators, custom drawing tools, and multi-timeframe analysis for precise entry and exit points.',
    color: 'gold',
  },
  {
    icon: PieChart,
    title: 'Portfolio Tracking',
    description: 'Unified dashboard to monitor all your positions, P&L, and exposure across multiple asset classes and brokers in real time.',
    color: 'green',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Automated stop-loss, position sizing calculators, and risk/reward analysis tools to protect your capital and maximize returns.',
    color: 'gold',
  },
  {
    icon: Zap,
    title: 'Algorithmic Strategies',
    description: 'Build, backtest, and deploy automated trading strategies with our no-code strategy builder or full Python/JavaScript API access.',
    color: 'green',
  },
  {
    icon: Bell,
    title: 'Expert Signals',
    description: 'Receive curated trade signals from verified professional traders with full transparency on performance history and risk metrics.',
    color: 'gold',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-navy-deep">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-DEFAULT/30 bg-gold-muted mb-6">
            <TrendingUp className="w-3.5 h-3.5 text-gold-DEFAULT" />
            <span className="text-sm font-medium text-gold-DEFAULT">Platform Features</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Everything You Need to
            <br />
            <span className="text-gradient-gold">Trade at the Top</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete suite of professional trading tools designed to give you an unfair advantage in any market condition.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isGreen = feature.color === 'green';
            return (
              <div
                key={feature.title}
                className="group relative p-6 rounded-2xl bg-navy-mid card-glow transition-all duration-300 hover:-translate-y-1 cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${
                  isGreen
                    ? 'bg-green-muted border border-green-DEFAULT/20 group-hover:border-green-DEFAULT/50'
                    : 'bg-gold-muted border border-gold-DEFAULT/20 group-hover:border-gold-DEFAULT/50'
                }`}>
                  <Icon className={`w-6 h-6 ${isGreen ? 'text-green-DEFAULT' : 'text-gold-DEFAULT'}`} />
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isGreen ? 'bg-green-DEFAULT' : 'bg-gold-DEFAULT'
                }`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-green-DEFAULT text-navy-deep font-bold text-base hover:bg-green-light transition-all duration-200 glow-green"
          >
            Explore All Features
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
