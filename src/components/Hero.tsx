import { Play, ArrowRight, Sparkles, Zap, Layout } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-accent-300/40 dark:bg-accent-600/20 blur-3xl animate-float" />
        <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-primary-300/40 dark:bg-primary-700/20 blur-3xl animate-float animation-delay-400" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-200/30 dark:bg-primary-800/20 blur-3xl animate-float animation-delay-800" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950/50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:text-primary-300 animate-fade-in-up">
            <Sparkles className="h-4 w-4" />
            AI-powered portfolio builder
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] animate-fade-in-up animation-delay-200">
            Build Your Future <br className="hidden sm:block" />
            with <span className="gradient-text">AI</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl animate-fade-in-up animation-delay-400">
            Portify AI turns your achievements into a stunning, professional
            portfolio in minutes. Generate, customize, and launch — no design
            skills required.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
            <a
              href="#lead"
              className="group inline-flex items-center justify-center gap-2 gradient-bg text-white font-semibold px-7 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-xl shadow-primary-500/30"
            >
              Get Started
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold px-7 py-3.5 rounded-full border border-slate-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition-transform"
            >
              <Play className="h-5 w-5 text-primary-500" />
              View Demo
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 animate-fade-in-up animation-delay-800">
            <div className="flex -space-x-3">
              {['from-amber-400 to-orange-500', 'from-emerald-400 to-teal-500', 'from-sky-400 to-blue-500', 'from-rose-400 to-pink-500'].map((g, i) => (
                <div key={i} className={`h-10 w-10 rounded-full bg-gradient-to-br ${g} ring-2 ring-white dark:ring-slate-900`} />
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">10,000+ students</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">already building with Portify</p>
            </div>
          </div>
        </div>

        {/* Mock preview */}
        <div className="relative animate-fade-in-up animation-delay-600">
          <div className="glass-card rounded-2xl p-4 shadow-2xl shadow-primary-500/10 rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 p-5">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg">JD</div>
                <div>
                  <div className="h-3 w-32 rounded bg-slate-300 dark:bg-slate-600 mb-2" />
                  <div className="h-2.5 w-24 rounded bg-slate-200 dark:bg-slate-700" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { icon: Zap, label: 'AI Generate' },
                  { icon: Layout, label: 'Templates' },
                  { icon: Sparkles, label: 'Polish' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="rounded-lg bg-white dark:bg-slate-800 p-3 border border-slate-200 dark:border-slate-700">
                    <Icon className="h-5 w-5 text-primary-500 mb-2" />
                    <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-2.5 w-full rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-2.5 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-2.5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
              <div className="mt-4 flex gap-2">
                <div className="h-8 flex-1 rounded-lg gradient-bg" />
                <div className="h-8 w-20 rounded-lg bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -top-5 -right-3 glass-card rounded-xl px-4 py-2.5 shadow-xl animate-float">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Portfolio ready in</p>
            <p className="text-lg font-extrabold gradient-text">2 minutes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
