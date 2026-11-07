import { Star, Quote } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const testimonials = [
  {
    quote:
      "I built my entire portfolio in one afternoon. The AI actually understood my projects and wrote them up better than I could. Landed two interviews the same week.",
    name: 'Aisha Patel',
    role: 'CS Student, MIT',
    initials: 'AP',
    color: 'from-rose-400 to-pink-500',
  },
  {
    quote:
      "The resume builder is a lifesaver. It reworded my bullet points to sound professional and I just exported a clean PDF. My career counselor was impressed.",
    name: 'Marcus Lee',
    role: 'Design Major, RISD',
    initials: 'ML',
    color: 'from-sky-400 to-blue-500',
  },
  {
    quote:
      "As someone who hates design, Portify AI made me look like I hired a pro. The templates are gorgeous and the customization is incredibly easy.",
    name: 'Sofia Ramirez',
    role: 'Engineering Student, Stanford',
    initials: 'SR',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    quote:
      "I went from no online presence to a custom domain portfolio in under an hour. Pro plan is worth every penny for a student on a budget.",
    name: 'James Okafor',
    role: 'Data Science, Columbia',
    initials: 'JO',
    color: 'from-amber-400 to-orange-500',
  },
  {
    quote:
      "The AI suggestions for missing sections caught things I would've never thought to add. My portfolio actually tells a story now.",
    name: 'Emily Chen',
    role: 'Marketing Major, NYU',
    initials: 'EC',
    color: 'from-violet-400 to-purple-500',
  },
  {
    quote:
      "Cleanest portfolio tool I've tried. Mobile-responsive out of the box and the dark mode toggle is a nice touch. Recruiters keep complimenting the layout.",
    name: 'David Kim',
    role: 'Bootcamp Grad',
    initials: 'DK',
    color: 'from-cyan-400 to-sky-500',
  },
];

export function Testimonials() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="testimonials" className="py-20 sm:py-28" ref={ref}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-sm font-bold uppercase tracking-wider gradient-text">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Loved by students everywhere
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Join thousands of students who turned their achievements into
            opportunity.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="reveal glass-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <Quote className="h-8 w-8 text-primary-300 dark:text-primary-700 mb-3" />
              <blockquote className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.initials}
                </div>
                <div>
                  <figcaption className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</figcaption>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
