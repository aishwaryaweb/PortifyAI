import { Sparkles, Twitter, Github, Linkedin } from 'lucide-react';

const cols = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Templates', 'Demo'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help Center', 'Community', 'Guides', 'Status'],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 font-extrabold text-lg text-slate-900 dark:text-white">
              <span className="gradient-bg h-8 w-8 rounded-lg flex items-center justify-center text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              Portify<span className="gradient-text"> AI</span>
            </a>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
              The AI-powered portfolio builder for students. Build your future,
              one section at a time.
            </p>
            <div className="mt-5 flex gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
                  aria-label="social link"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Portify AI. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400">Privacy</a>
            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400">Terms</a>
            <a href="#" className="hover:text-primary-600 dark:hover:text-primary-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
