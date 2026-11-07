import { Sparkles, FileText, Layout } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const features = [
  {
    icon: Sparkles,
    title: 'AI Portfolio Generation',
    description:
      'Describe your achievements and let our AI craft a polished, structured portfolio page — projects, skills, and experiences organized automatically.',
    points: ['One-click generation', 'Smart content structuring', 'Auto-suggested sections'],
  },
  {
    icon: FileText,
    title: 'Resume Building',
    description:
      'Turn your portfolio into a recruiter-ready resume. Pick a layout, and AI optimizes bullet points for impact and ATS compatibility.',
    points: ['ATS-friendly formats', 'AI-optimized bullets', 'Export to PDF'],
  },
  {
    icon: Layout,
    title: 'Customizable Templates',
    description:
      'Choose from a growing library of modern, responsive templates. Tweak colors, fonts, and sections to match your personal brand.',
    points: ['12+ premium themes', 'Live color editor', 'Fully responsive'],
  },
];

export function Features() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="features" className="py-20 sm:py-28" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-sm font-bold uppercase tracking-wider gradient-text">
            Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Everything you need to stand out
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Three powerful tools that take you from blank page to professional
            presence — without the overwhelm.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative glass-card rounded-2xl p-7 hover:shadow-2xl hover:shadow-primary-500/10 hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="h-14 w-14 rounded-xl gradient-bg flex items-center justify-center text-white shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">
                {f.description}
              </p>
              <ul className="mt-5 space-y-2">
                {f.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="h-5 w-5 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-300 text-xs font-bold">✓</span>
                    {p}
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
