'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  MapPin, Mail, Globe, Github, Linkedin, Twitter,
  ExternalLink, Code2, Briefcase, FolderOpen, ArrowLeft,
  CheckCircle, Copy, Check
} from 'lucide-react';

export default function PortfolioPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const username = params.username;
  const isNew = searchParams.get('new') === '1';

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    if (!username) return;
    fetch(`/api/portfolio?username=${username}`)
      .then(r => {
        if (r.status === 404) { setNotFound(true); setLoading(false); return null; }
        return r.json();
      })
      .then(d => { if (d) { setData(d); setLoading(false); } })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [username]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-muted text-sm">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="font-display text-4xl text-paper mb-3">Portfolio not found</h1>
          <p className="text-muted mb-8">/{username} doesn't exist yet.</p>
          <Link href={`/create?username=${username}`} className="bg-accent text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-accent/90 transition-colors">
            Claim /{username}
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen">
      {/* Success banner */}
      {isNew && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-accent py-3 px-4 flex items-center justify-center gap-2 text-white text-sm">
          <CheckCircle size={16} />
          <span>Your portfolio is live! Share this link with the world.</span>
          <button onClick={copyLink} className="ml-2 flex items-center gap-1 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg transition-colors">
            {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy link</>}
          </button>
        </div>
      )}

      {/* Nav */}
      <nav className={`fixed left-0 right-0 z-40 flex items-center justify-between px-8 py-4 border-b border-border/50 backdrop-blur-md bg-ink/60 ${isNew ? 'top-10' : 'top-0'}`}>
        <Link href="/" className="flex items-center gap-2 text-muted hover:text-paper transition-colors">
          <Code2 size={16} className="text-accent" />
          <span className="text-sm font-display">DevFolio</span>
        </Link>

        {/* Section nav */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${activeSection === s.id ? 'text-accent bg-accent/10' : 'text-muted hover:text-paper'}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={copyLink} className="flex items-center gap-1.5 text-muted hover:text-paper text-xs px-3 py-2 border border-border rounded-lg hover:border-muted transition-colors">
            {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Share</>}
          </button>
          <Link href="/create" className="bg-accent text-white text-xs px-3 py-2 rounded-lg hover:bg-accent/90 transition-colors">
            Create yours
          </Link>
        </div>
      </nav>

      {/* HERO / ABOUT */}
      <section id="about" className={`${isNew ? 'pt-36' : 'pt-28'} pb-24 px-8 max-w-5xl mx-auto`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

          {/* Left: identity */}
          <div className="md:col-span-1 animate-fade-up stagger-1">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent/30 to-purple-500/20 border border-accent/20 flex items-center justify-center text-5xl mb-6">
              {data.avatar_emoji || '👨‍💻'}
            </div>

            {data.available_for_work && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for work
              </div>
            )}

            <h1 className="font-display text-4xl text-paper mb-2 leading-tight">{data.name}</h1>
            {data.tagline && <p className="text-muted text-sm leading-relaxed mb-4">{data.tagline}</p>}

            {/* Meta */}
            <div className="space-y-2 mb-6">
              {data.location && (
                <div className="flex items-center gap-2 text-muted text-xs">
                  <MapPin size={12} className="text-accent" />
                  {data.location}
                </div>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`} className="flex items-center gap-2 text-muted hover:text-accent text-xs transition-colors">
                  <Mail size={12} className="text-accent" />
                  {data.email}
                </a>
              )}
              {data.website && (
                <a href={data.website.startsWith('http') ? data.website : `https://${data.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted hover:text-accent text-xs transition-colors">
                  <Globe size={12} className="text-accent" />
                  {data.website}
                </a>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {data.github && (
                <a href={data.github.startsWith('http') ? data.github : `https://${data.github}`} target="_blank" rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-paper hover:border-muted transition-colors">
                  <Github size={14} />
                </a>
              )}
              {data.linkedin && (
                <a href={data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`} target="_blank" rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-paper hover:border-muted transition-colors">
                  <Linkedin size={14} />
                </a>
              )}
              {data.twitter && (
                <a href={data.twitter.startsWith('http') ? data.twitter : `https://${data.twitter}`} target="_blank" rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-paper hover:border-muted transition-colors">
                  <Twitter size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Right: bio */}
          <div className="md:col-span-2 animate-fade-up stagger-2">
            {data.bio && (
              <div>
                <div className="section-line" />
                <p className="text-paper/80 text-lg leading-relaxed font-light">{data.bio}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      {data.skills?.length > 0 && (
        <section id="skills" className="py-20 px-8 border-t border-border/40">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <Code2 size={18} className="text-accent" />
              <h2 className="font-display text-3xl text-paper">Skills & Stack</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="skill-tag text-sm py-2 px-4"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      {data.experience?.some(e => e.company) && (
        <section id="experience" className="py-20 px-8 border-t border-border/40">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <Briefcase size={18} className="text-accent" />
              <h2 className="font-display text-3xl text-paper">Experience</h2>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />

              <div className="space-y-10 pl-8">
                {data.experience.filter(e => e.company).map((exp, i) => (
                  <div key={i} className="relative animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                    {/* Timeline dot */}
                    <div className="absolute -left-8 top-1 w-2 h-2 rounded-full bg-accent border-2 border-ink" />

                    <div className="card hover:border-accent/30 transition-colors">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="text-paper font-medium text-lg">{exp.role}</h3>
                          <p className="text-accent text-sm">{exp.company}</p>
                        </div>
                        {exp.period && (
                          <span className="text-muted text-xs font-mono bg-surface px-2 py-1 rounded shrink-0">
                            {exp.period}
                          </span>
                        )}
                      </div>
                      {exp.description && (
                        <p className="text-muted text-sm leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {data.projects?.some(p => p.name) && (
        <section id="projects" className="py-20 px-8 border-t border-border/40">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <FolderOpen size={18} className="text-accent" />
              <h2 className="font-display text-3xl text-paper">Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.projects.filter(p => p.name).map((project, i) => (
                <div key={i} className="card hover:border-accent/40 transition-all hover:-translate-y-1 group" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-paper font-medium text-lg group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    {project.url && (
                      <a
                        href={project.url.startsWith('http') ? project.url : `https://${project.url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted hover:text-accent transition-colors shrink-0 ml-2"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  {project.description && (
                    <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>
                  )}

                  {project.tech?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-md text-xs bg-surface border border-border text-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            <span className="text-paper font-medium">{data.name}</span>'s portfolio · Built with DevFolio
          </p>
          <Link href="/create" className="flex items-center gap-2 text-accent text-sm hover:underline">
            Create your own portfolio →
          </Link>
        </div>
      </footer>
    </div>
  );
}
