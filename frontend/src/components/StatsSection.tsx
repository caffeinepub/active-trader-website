import { useEffect, useRef, useState } from 'react';
import { Users, DollarSign, Activity, Star } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: '+',
    label: 'Active Traders',
    description: 'Professionals trust our platform daily',
    color: 'green',
  },
  {
    icon: DollarSign,
    value: 500,
    prefix: '$',
    suffix: 'M+',
    label: 'Volume Traded',
    description: 'Monthly trading volume on our platform',
    color: 'gold',
  },
  {
    icon: Activity,
    value: 99.9,
    suffix: '%',
    label: 'Platform Uptime',
    description: 'Guaranteed reliability when it matters most',
    color: 'green',
    decimal: true,
  },
  {
    icon: Star,
    value: 4.9,
    suffix: '★',
    label: 'User Rating',
    description: 'Average rating from verified traders',
    color: 'gold',
    decimal: true,
  },
];

function useCountUp(target: number, duration: number = 2000, decimal: boolean = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration, decimal]);

  return { count, setStarted };
}

function StatCard({ stat }: { stat: typeof stats[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { count, setStarted } = useCountUp(stat.value, 2200, stat.decimal);
  const Icon = stat.icon;
  const isGreen = stat.color === 'green';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [setStarted]);

  return (
    <div
      ref={ref}
      className={`relative p-8 rounded-2xl bg-navy-mid text-center transition-all duration-300 hover:-translate-y-1 ${
        isGreen ? 'card-glow' : 'card-gold-glow'
      }`}
    >
      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 ${
        isGreen
          ? 'bg-green-muted border border-green-DEFAULT/30'
          : 'bg-gold-muted border border-gold-DEFAULT/30'
      }`}>
        <Icon className={`w-7 h-7 ${isGreen ? 'text-green-DEFAULT' : 'text-gold-DEFAULT'}`} />
      </div>

      {/* Number */}
      <div className="font-display font-bold text-5xl lg:text-6xl mb-2">
        <span className={isGreen ? 'text-gradient-green' : 'text-gradient-gold'}>
          {stat.prefix || ''}{stat.decimal ? count.toFixed(1) : count.toLocaleString()}{stat.suffix}
        </span>
      </div>

      {/* Label */}
      <div className="font-display font-semibold text-lg text-foreground mb-2">{stat.label}</div>
      <div className="text-sm text-muted-foreground">{stat.description}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 lg:py-32 bg-navy-DEFAULT overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-green-DEFAULT/3 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-DEFAULT/30 bg-green-muted mb-6">
            <Activity className="w-3.5 h-3.5 text-green-DEFAULT" />
            <span className="text-sm font-medium text-green-DEFAULT">Why Choose Us</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Numbers That
            <span className="text-gradient-green"> Speak for Themselves</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professional traders who rely on ActiveTrader Pro for their daily market operations.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
