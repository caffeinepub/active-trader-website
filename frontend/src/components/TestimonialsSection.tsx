import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'Prop Trader · 8 Years Experience',
    initials: 'MC',
    quote: "ActiveTrader Pro completely transformed my workflow. The real-time analytics and charting tools are on par with institutional platforms — but at a fraction of the cost. My win rate improved by 23% in the first quarter.",
    rating: 5,
    stats: '+23% Win Rate',
    color: 'green',
  },
  {
    name: 'Sarah Okonkwo',
    role: 'Hedge Fund Analyst · CFA',
    initials: 'SO',
    quote: "The risk management suite is exceptional. I can monitor portfolio exposure across 12 different asset classes simultaneously. The algorithmic strategy builder saved our team hundreds of hours of development time.",
    rating: 5,
    stats: '12 Asset Classes',
    color: 'gold',
    featured: true,
  },
  {
    name: 'James Whitfield',
    role: 'Retail Trader · Options Specialist',
    initials: 'JW',
    quote: "I've tried every major trading platform out there. Nothing comes close to the speed and reliability of ActiveTrader Pro. The expert signals alone have paid for my subscription 10x over this year.",
    rating: 5,
    stats: '10x ROI on Subscription',
    color: 'green',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-navy-deep overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-DEFAULT/30 bg-gold-muted mb-6">
            <Star className="w-3.5 h-3.5 text-gold-DEFAULT fill-gold-DEFAULT" />
            <span className="text-sm font-medium text-gold-DEFAULT">Client Testimonials</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Trusted by
            <span className="text-gradient-gold"> Professional Traders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't take our word for it — hear from the traders who use ActiveTrader Pro every day.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => {
            const isGreen = testimonial.color === 'green';
            return (
              <div
                key={testimonial.name}
                className={`relative p-8 rounded-2xl bg-navy-mid transition-all duration-300 hover:-translate-y-1 ${
                  testimonial.featured
                    ? 'card-gold-glow lg:scale-105'
                    : 'card-glow'
                }`}
              >
                {testimonial.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold-DEFAULT text-navy-deep text-xs font-bold">
                    Most Popular
                  </div>
                )}

                {/* Quote icon */}
                <Quote className={`w-8 h-8 mb-5 ${isGreen ? 'text-green-DEFAULT/40' : 'text-gold-DEFAULT/40'}`} />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-DEFAULT fill-gold-DEFAULT" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>

                {/* Stat badge */}
                <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold mb-6 ${
                  isGreen
                    ? 'bg-green-muted text-green-DEFAULT border border-green-DEFAULT/20'
                    : 'bg-gold-muted text-gold-DEFAULT border border-gold-DEFAULT/20'
                }`}>
                  {testimonial.stats}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-navy-border">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm ${
                    isGreen
                      ? 'bg-green-muted text-green-DEFAULT border border-green-DEFAULT/30'
                      : 'bg-gold-muted text-gold-DEFAULT border border-gold-DEFAULT/30'
                  }`}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
