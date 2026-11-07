import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/lib/supabase';

interface Errors {
  name?: string;
  email?: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export function LeadForm() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [submitError, setSubmitError] = useState('');

  function validate(): boolean {
    const next: Errors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    } else if (name.trim().length < 2) {
      next.name = 'Name must be at least 2 characters.';
    }

    if (!email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setStatus('loading');

    const { error } = await supabase
      .from('waitlist')
      .insert({ name: name.trim(), email: email.trim() });

    if (error) {
      setStatus('error');
      // 23505 = unique_violation (email already signed up)
      if (error.code === '23505') {
        setSubmitError("You're already on the waitlist with this email!");
      } else {
        setSubmitError('Something went wrong. Please try again in a moment.');
      }
      return;
    }

    setStatus('success');
  }

  function handleNameChange(value: string) {
    setName(value);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  }

  function handleEmailChange(value: string) {
    setEmail(value);
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
  }

  function resetForm() {
    setStatus('idle');
    setName('');
    setEmail('');
    setErrors({});
    setSubmitError('');
  }

  return (
    <section id="lead" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-950/50" ref={ref}>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-3xl glass-card p-8 sm:p-12 shadow-xl">
          <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-primary-300/30 dark:bg-primary-700/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-accent-300/30 dark:bg-accent-700/20 blur-3xl" />

          <div className="relative text-center">
            <span className="text-sm font-bold uppercase tracking-wider gradient-text">
              Get Started
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Start building your portfolio today
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              Join the waitlist and be the first to know when we launch. No
              credit card required.
            </p>
          </div>

          {status === 'success' ? (
            <div className="relative mt-8 flex flex-col items-center text-center animate-fade-in-up">
              <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                You're on the list, {name.trim().split(' ')[0]}!
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-sm">
                We'll reach out to {email.trim()} the moment Portify AI is ready
                for you.
              </p>
              <button
                onClick={resetForm}
                className="mt-6 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="relative mt-8 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Jane Doe"
                  aria-invalid={!!errors.name}
                  className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-primary-500/40 ${
                    errors.name
                      ? 'border-rose-400 focus:border-rose-500'
                      : 'border-slate-200 dark:border-slate-700 focus:border-primary-500'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-500">
                    <AlertCircle className="h-4 w-4" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="jane@example.com"
                  aria-invalid={!!errors.email}
                  className={`w-full rounded-xl border bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-primary-500/40 ${
                    errors.email
                      ? 'border-rose-400 focus:border-rose-500'
                      : 'border-slate-200 dark:border-slate-700 focus:border-primary-500'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-500">
                    <AlertCircle className="h-4 w-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              {status === 'error' && submitError && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 px-4 py-3 text-sm text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group w-full inline-flex items-center justify-center gap-2 gradient-bg text-white font-semibold py-3.5 rounded-xl hover:scale-[1.02] active:scale-95 transition-transform shadow-lg shadow-primary-500/25 disabled:opacity-70 disabled:hover:scale-100"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Joining the waitlist...
                  </>
                ) : (
                  <>
                    Join the Waitlist
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
