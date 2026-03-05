'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Globe, Zap, Users, Star, ChevronRight } from 'lucide-react';

const EXAMPLE_PORTFOLIOS = [
  { username: 'janedoe', role: 'Full Stack Engineer', skills: ['React', 'Node.js', 'PostgreSQL'] },
  { username: 'alexkim', role: 'Frontend Developer', skills: ['Vue', 'TypeScript', 'Figma'] },
  { username: 'mariagarcia', role: 'DevOps Engineer', skills: ['Docker', 'K8s', 'AWS'] },
];

const FEATURES = [
  { icon: Zap, title: 'Instant Setup', desc: 'Fill a form, get your portfolio live in under 2 minutes. No account, no hassle.' },
  { icon: Globe, title: 'Shareable Link', desc: 'Your portfolio lives at /your-name — share it with recruiters, clients, or the world.' },
  { icon: Code2, title: 'Dev-Focused', desc: 'Built for developers. Showcase projects, skills, and experience the right way.' },
  { icon: Users, title: 'No Auth Needed', desc: 'Just pick a username and start building. Your link is your identity.' },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 border-b border-border/50 backdrop-blur-md bg-ink/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <Code2 size={16} className="text-white" />
          </div>
          <span className="font-display text-lg text-paper">DevFolio</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/explore" className="text-muted hover:text-paper text-sm transition-colors">
            Explore
          </Link>
          <Link href="/create" className="bg-accent hover:bg-accent/90 text-white text-sm px-4 py-2 rounded-lg transition-colors font-medium">
            Create Yours
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-28 px-8 max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-medium mb-8">
            <Star size={10} fill="currentColor" />
            Free forever · No account needed
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl md:text-8xl text-paper leading-[0.95] mb-6 tracking-tight">
            Your dev story,<br />
            <span className="text-accent italic">beautifully told.</span>
          </h1>

          <p className="text-muted text-xl max-w-xl mb-12 leading-relaxed">
            Build a stunning developer portfolio in minutes. Projects, skills, experience — all in one shareable link.
          </p>

          {/* CTA with username input */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-md">
            <div className="flex-1 flex items-center bg-surface border border-border rounded-xl px-4 py-3 focus-within:border-accent transition-colors">
              <span className="text-muted text-sm mr-1">devfolio.app/</span>
              <input
                type="text"
                placeholder="your-name"
                value={username}
                onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                className="flex-1 bg-transparent text-paper text-sm focus:outline-none placeholder-muted/50"
              />
            </div>
            <Link
              href={username ? `/create?username=${username}` : '/create'}
              className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl font-medium transition-all hover:gap-3 group"
            >
              Claim it
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Floating cards (decorative portfolio preview) */}
        <div className={`mt-24 relative transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="relative mx-auto max-w-4xl">
            {/* Main preview card */}
            <div className="card glow-accent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

              {/* Browser chrome */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <div className="flex-1 mx-4 bg-surface rounded-md px-3 py-1 text-xs text-muted">
                  devfolio.app/janedoe
                </div>
              </div>

              {/* Mock portfolio content */}
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-1 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/30 to-purple-500/20 border border-accent/20" />
                  <div>
                    <div className="h-4 w-24 bg-paper/20 rounded mb-2" />
                    <div className="h-3 w-32 bg-muted/30 rounded" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['React', 'TypeScript', 'Node'].map(s => (
                      <span key={s} className="skill-tag text-xs py-0.5">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="col-span-2 space-y-3">
                  {[1, 2].map(i => (
                    <div key={i} className="p-3 bg-surface/60 rounded-lg border border-border/50">
                      <div className="h-3 w-3/4 bg-paper/20 rounded mb-2" />
                      <div className="h-2 w-full bg-muted/20 rounded mb-1" />
                      <div className="h-2 w-2/3 bg-muted/20 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-8 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <div className="section-line" />
            <h2 className="font-display text-4xl text-paper mb-4">
              Everything you need,<br />nothing you don't.
            </h2>
            <p className="text-muted text-lg max-w-md">
              Simple, fast, and actually looks good. No templates, no subscriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="card hover:border-accent/40 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon size={18} className="text-accent" />
                </div>
                <h3 className="text-paper font-medium mb-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example portfolios */}
      <section className="py-24 px-8 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="section-line" />
              <h2 className="font-display text-4xl text-paper">Recent portfolios</h2>
            </div>
            <Link href="/explore" className="text-accent text-sm hover:underline flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXAMPLE_PORTFOLIOS.map(({ username, role, skills }) => (
              <Link key={username} href={`/${username}`}>
                <div className="card hover:border-accent/50 transition-all hover:-translate-y-1 cursor-pointer group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/40 to-purple-500/30 border border-border flex items-center justify-center text-paper font-display text-sm">
                      {username[0].toUpperCase()}
                    </div>
                    <div>
                      <div className="text-paper text-sm font-medium">/{username}</div>
                      <div className="text-muted text-xs">{role}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map(s => (
                      <span key={s} className="skill-tag text-xs py-0.5">{s}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-accent text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    View portfolio <ChevronRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-24 px-8 border-t border-border/40">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-5xl text-paper mb-6">
            Ready to stand out?
          </h2>
          <p className="text-muted text-lg mb-8">
            Takes 2 minutes. Lasts forever.
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all hover:gap-3 group"
          >
            Build your portfolio
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center">
              <Code2 size={12} className="text-white" />
            </div>
            <span className="font-display text-paper text-sm">DevFolio</span>
          </div>
          <p className="text-muted text-xs">Built with Next.js · Free forever</p>
        </div>
      </footer>
    </div>
  );
}
