import { Check, Zap, Crown, Rocket } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    icon: Rocket,
    price: 29,
    description: 'Perfect for traders just getting started with professional tools.',
    color: 'muted',
    features: [
      'Real-time market data (15 symbols)',
      'Basic charting (20 indicators)',
      'Portfolio tracking (up to 5 accounts)',
      'Email alerts & notifications',
      'Mobile app access',
      'Community forum access',
    ],
    cta: 'Start Basic',
    featured: false,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: 79,
    description: 'The complete toolkit for serious active traders.',
    color: 'green',
    features: [
      'Real-time data (unlimited symbols)',
      'Advanced charting (100+ indicators)',
      'Unlimited portfolio accounts',
      'Risk management suite',
      'Algorithmic strategy builder',
      'Expert signals (10/month)',
      'Priority support (24/7)',
      'API access (10K calls/day)',
    ],
    cta: 'Start Pro — Most Popular',
    featured: true,
  },
  {
    name: 'Elite',
    icon: Crown,
    price: 199,
    description: 'Institutional-grade tools for professional trading firms.',
    color: 'gold',
    features: [
      'Everything in Pro',
      'Unlimited expert signals',
      'Custom algorithmic strategies',
      'Dedicated account manager',
      'White-label options',
      'Unlimited API access',
      'Co-location services',
      'Custom data integrations',
    ],
    cta: 'Start Elite',
    featured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-navy-DEFAULT overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-gold-DEFAULT/3 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-DEFAULT/30 bg-green-muted mb-6">
            <Zap className="w-3.5 h-3.5 text-green-DEFAULT" />
            <span className="text-sm font-medium text-green-DEFAULT">Pricing Plans</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent
            <span className="text-gradient-green"> Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. No long-term contracts. Cancel anytime. Start with a 14-day free trial on any plan.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isGreen = plan.color === 'green';
            const isGold = plan.color === 'gold';

            return (
              <div
                key={plan.name}
                className={`relative p-8 rounded-2xl bg-navy-mid transition-all duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? 'card-glow lg:scale-105 ring-1 ring-green-DEFAULT/40'
                    : isGold
                    ? 'card-gold-glow'
                    : 'border border-navy-border'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-green-DEFAULT text-navy-deep text-xs font-bold shadow-green-glow">
                    ⚡ Most Popular
                  </div>
                )}

                {/* Plan header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isGreen
                      ? 'bg-green-muted border border-green-DEFAULT/30'
                      : isGold
                      ? 'bg-gold-muted border border-gold-DEFAULT/30'
                      : 'bg-navy-light border border-navy-border'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isGreen ? 'text-green-DEFAULT' : isGold ? 'text-gold-DEFAULT' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-foreground">{plan.name}</div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-sm text-muted-foreground font-medium">$</span>
                    <span className={`font-display font-bold text-5xl ${
                      isGreen ? 'text-gradient-green' : isGold ? 'text-gradient-gold' : 'text-foreground'
                    }`}>
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground mb-1">/month</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Billed monthly · 14-day free trial</div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        isGreen ? 'text-green-DEFAULT' : isGold ? 'text-gold-DEFAULT' : 'text-muted-foreground'
                      }`} />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.featured
                      ? 'bg-green-DEFAULT text-navy-deep hover:bg-green-light glow-green'
                      : isGold
                      ? 'bg-gold-DEFAULT text-navy-deep hover:bg-gold-light glow-gold'
                      : 'bg-navy-light border border-navy-border text-foreground hover:border-green-DEFAULT/40 hover:bg-navy-light/80'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-muted-foreground mt-10">
          All plans include a 14-day free trial. No credit card required to start.
          <span className="text-green-DEFAULT font-medium"> Cancel anytime.</span>
        </p>
      </div>
    </section>
  );
}
