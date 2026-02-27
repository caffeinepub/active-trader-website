import { useState } from 'react';
import { Send, MessageSquare, Mail, User } from 'lucide-react';
import { SiX, SiLinkedin, SiTelegram } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-navy-deep overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-green-DEFAULT/4 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: CTA Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-DEFAULT/30 bg-green-muted mb-6">
              <MessageSquare className="w-3.5 h-3.5 text-green-DEFAULT" />
              <span className="text-sm font-medium text-green-DEFAULT">Get In Touch</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
              Ready to Trade at
              <br />
              <span className="text-gradient-green">Your Full Potential?</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Join over 10,000 professional traders who have already upgraded their trading game. Our team is ready to help you get started.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-9 h-9 rounded-lg bg-green-muted border border-green-DEFAULT/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-green-DEFAULT" />
                </div>
                <span className="text-sm">support@activetraderpro.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-9 h-9 rounded-lg bg-green-muted border border-green-DEFAULT/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4 text-green-DEFAULT" />
                </div>
                <span className="text-sm">Live chat available 24/7 for Pro & Elite members</span>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-4">Follow us on social media</p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: SiX, label: 'X (Twitter)', href: '#' },
                  { Icon: SiLinkedin, label: 'LinkedIn', href: '#' },
                  { Icon: SiTelegram, label: 'Telegram', href: '#' },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-11 h-11 rounded-xl bg-navy-mid border border-navy-border flex items-center justify-center text-muted-foreground hover:text-green-DEFAULT hover:border-green-DEFAULT/40 hover:bg-green-muted transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="p-8 rounded-2xl bg-navy-mid card-glow">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-muted border border-green-DEFAULT/30 flex items-center justify-center mx-auto mb-5">
                  <Send className="w-7 h-7 text-green-DEFAULT" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">Message Sent!</h3>
                <p className="text-muted-foreground text-sm">
                  Thanks for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  className="mt-6 text-sm text-green-DEFAULT hover:text-green-light transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-1">Send us a message</h3>
                  <p className="text-sm text-muted-foreground">We'll respond within 24 hours.</p>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="bg-navy-light border-navy-border text-foreground placeholder:text-muted-foreground focus:border-green-DEFAULT/60 focus:ring-green-DEFAULT/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="bg-navy-light border-navy-border text-foreground placeholder:text-muted-foreground focus:border-green-DEFAULT/60 focus:ring-green-DEFAULT/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your trading needs..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-navy-light border-navy-border text-foreground placeholder:text-muted-foreground focus:border-green-DEFAULT/60 focus:ring-green-DEFAULT/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-green-DEFAULT text-navy-deep font-bold text-sm hover:bg-green-light transition-all duration-200 glow-green disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-navy-deep/30 border-t-navy-deep rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
