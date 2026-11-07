import { Check, Sparkles } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const plans = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started and exploring.',
    features: [
      '1 portfolio',
      '3 basic templates',
      'AI generation (5 / month)',
      'Resume export (watermarked)',
      'Community support',
    ],
    cta: 'Start for Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 9,
    period: '/month',
    description: 'For serious students ready to land opportunities.',
    features: [
      'Unlimited portfolios',
      'All 12+ premium templates',
      'Unlimited AI generation',
      'ATS-optimized resume export',
      'Custom domain support',
      'Priority email support',
      'Remove Portify branding',
    ],
    cta: 'Go Pro',
    highlighted: true,
  },
];

export function Pricing() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950/50" ref={ref}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-sm font-bold uppercase tracking-wider gradient-text">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Simple, student-friendly pricing
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Start free. Upgrade when you're ready to go pro. Cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.highlighted
                  ? 'gradient-bg text-white shadow-2xl shadow-primary-500/30 scale-[1.02]'
                  : 'glass-card hover:shadow-xl'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-white text-primary-600 text-xs font-bold px-4 py-1.5 shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  MOST POPULAR
                </span>
              )}

              <h3 className={`text-lg font-bold ${plan.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {plan.name}
              </h3>
              <p className={`mt-1 text-sm ${plan.highlighted ? 'text-primary-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {plan.description}
              </p>

              <div className="mt-6 flex items-end gap-1">
                <span className={`text-5xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  ${plan.price}
                </span>
                <span className={`mb-1.5 text-sm font-medium ${plan.highlighted ? 'text-primary-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {plan.period}
                </span>
              </div>

              <a
                href="#lead"
                className={`mt-6 block text-center font-semibold py-3.5 rounded-full transition-all hover:scale-[1.02] active:scale-95 ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-primary-50'
                    : 'gradient-bg text-white shadow-lg shadow-primary-500/25'
                }`}
              >
                {plan.cta}
              </a>

              <ul className="mt-7 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className={`flex items-start gap-3 text-sm ${plan.highlighted ? 'text-primary-50' : 'text-slate-700 dark:text-slate-300'}`}>
                    <span className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlighted ? 'bg-white/20' : 'bg-primary-100 dark:bg-primary-900/50'
                    }`}>
                      <Check className={`h-3.5 w-3.5 ${plan.highlighted ? 'text-white' : 'text-primary-600 dark:text-primary-300'}`} />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
