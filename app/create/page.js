'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  User, Briefcase, Code2, FolderOpen, ArrowRight,
  ArrowLeft, Plus, Trash2, Check, Globe, Github,
  Linkedin, Twitter, ChevronRight, Loader2
} from 'lucide-react';

const STEPS = [
  { id: 'basics', label: 'Basics', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'publish', label: 'Publish', icon: Check },
];

const SKILL_SUGGESTIONS = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'Angular', 'Node.js',
  'Python', 'Django', 'FastAPI', 'Go', 'Rust', 'Java', 'Spring Boot',
  'PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Docker', 'Kubernetes',
  'AWS', 'GCP', 'Azure', 'Terraform', 'CI/CD', 'Git',
  'GraphQL', 'REST APIs', 'WebSockets', 'Tailwind CSS', 'Figma',
];

function CreatePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    username: searchParams.get('username') || '',
    name: '',
    tagline: '',
    bio: '',
    avatar_emoji: '👨‍💻',
    location: '',
    email: '',
    website: '',
    github: '',
    linkedin: '',
    twitter: '',
    skills: [],
    experience: [{ company: '', role: '', period: '', description: '' }],
    projects: [{ name: '', description: '', url: '', tech: [] }],
    available_for_work: true,
  });

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const addSkill = (skill) => {
    if (!form.skills.includes(skill) && form.skills.length < 20) {
      update('skills', [...form.skills, skill]);
    }
  };

  const removeSkill = (skill) => {
    update('skills', form.skills.filter(s => s !== skill));
  };

  const addExp = () => {
    update('experience', [...form.experience, { company: '', role: '', period: '', description: '' }]);
  };

  const updateExp = (i, field, val) => {
    const exp = [...form.experience];
    exp[i] = { ...exp[i], [field]: val };
    update('experience', exp);
  };

  const removeExp = (i) => {
    update('experience', form.experience.filter((_, idx) => idx !== i));
  };

  const addProject = () => {
    update('projects', [...form.projects, { name: '', description: '', url: '', tech: [] }]);
  };

  const updateProject = (i, field, val) => {
    const projects = [...form.projects];
    projects[i] = { ...projects[i], [field]: val };
    update('projects', projects);
  };

  const removeProject = (i) => {
    update('projects', form.projects.filter((_, idx) => idx !== i));
  };

  const handlePublish = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save');
      router.push(`/${form.username}?new=1`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  const EMOJIS = ['👨‍💻', '👩‍💻', '🧑‍💻', '🚀', '⚡', '🔥', '💡', '🎯', '🛠️', '🌐'];

  return (
    <div className="min-h-screen py-12 px-4">
      {/* Top nav */}
      <div className="max-w-3xl mx-auto mb-10">
        <Link href="/" className="flex items-center gap-2 text-muted hover:text-paper transition-colors w-fit">
          <ArrowLeft size={16} />
          <span className="text-sm">DevFolio</span>
        </Link>
      </div>

      {/* Progress steps */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const done = i < step;
            const active = i === step;
            return (
              <div key={s.id} className="flex items-center gap-2 flex-1">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    active ? 'bg-accent text-white' :
                    done ? 'text-accent cursor-pointer hover:bg-accent/10' :
                    'text-muted cursor-default'
                  }`}
                >
                  {done ? <Check size={14} /> : <Icon size={14} />}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px ${done ? 'bg-accent/40' : 'bg-border'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form card */}
      <div className="max-w-3xl mx-auto card">

        {/* STEP 0 - Basics */}
        {step === 0 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-display text-3xl text-paper mb-1">Let's start with you</h2>
              <p className="text-muted text-sm">The basics — who you are and how to reach you.</p>
            </div>

            {/* Emoji avatar picker */}
            <div>
              <label className="block text-sm text-muted mb-3">Pick your avatar</label>
              <div className="flex flex-wrap gap-2">
                {EMOJIS.map(e => (
                  <button
                    key={e}
                    onClick={() => update('avatar_emoji', e)}
                    className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                      form.avatar_emoji === e ? 'bg-accent/20 border-2 border-accent scale-110' : 'bg-surface border border-border hover:border-muted'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2">Username <span className="text-accent">*</span></label>
                <div className="flex items-center bg-surface border border-border rounded-lg px-3 py-3 focus-within:border-accent transition-colors">
                  <span className="text-muted text-sm mr-1">/</span>
                  <input
                    className="flex-1 bg-transparent text-paper text-sm focus:outline-none"
                    placeholder="your-name"
                    value={form.username}
                    onChange={e => update('username', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Full Name <span className="text-accent">*</span></label>
                <input className="input-field" placeholder="Jane Doe" value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
            </div>

            <div>
              <label className="block text-sm text-muted mb-2">Tagline</label>
              <input className="input-field" placeholder="Full Stack Engineer · Building things that matter" value={form.tagline} onChange={e => update('tagline', e.target.value)} />
            </div>

            <div>
              <label className="block text-sm text-muted mb-2">Bio</label>
              <textarea className="input-field resize-none" rows={4} placeholder="Tell your story — who you are, what you build, what excites you..." value={form.bio} onChange={e => update('bio', e.target.value)} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2">Location</label>
                <input className="input-field" placeholder="San Francisco, CA" value={form.location} onChange={e => update('location', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Email</label>
                <input className="input-field" placeholder="jane@example.com" type="email" value={form.email} onChange={e => update('email', e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2 flex items-center gap-1.5"><Github size={13} /> GitHub</label>
                <input className="input-field" placeholder="github.com/janedoe" value={form.github} onChange={e => update('github', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2 flex items-center gap-1.5"><Linkedin size={13} /> LinkedIn</label>
                <input className="input-field" placeholder="linkedin.com/in/janedoe" value={form.linkedin} onChange={e => update('linkedin', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2 flex items-center gap-1.5"><Twitter size={13} /> Twitter/X</label>
                <input className="input-field" placeholder="twitter.com/janedoe" value={form.twitter} onChange={e => update('twitter', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2 flex items-center gap-1.5"><Globe size={13} /> Website</label>
                <input className="input-field" placeholder="janedoe.com" value={form.website} onChange={e => update('website', e.target.value)} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => update('available_for_work', !form.available_for_work)}
                className={`w-11 h-6 rounded-full transition-colors relative ${form.available_for_work ? 'bg-accent' : 'bg-surface border border-border'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${form.available_for_work ? 'left-6' : 'left-1'}`} />
              </button>
              <span className="text-sm text-muted">Open to work</span>
            </div>
          </div>
        )}

        {/* STEP 1 - Skills */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-display text-3xl text-paper mb-1">Your tech stack</h2>
              <p className="text-muted text-sm">Pick the technologies you know and love.</p>
            </div>

            {/* Selected skills */}
            {form.skills.length > 0 && (
              <div>
                <label className="block text-sm text-muted mb-3">Selected ({form.skills.length}/20)</label>
                <div className="flex flex-wrap gap-2">
                  {form.skills.map(skill => (
                    <button key={skill} onClick={() => removeSkill(skill)} className="skill-tag flex items-center gap-1.5 hover:bg-red-500/10 hover:text-red-400 hover:border-red-400/30 transition-colors">
                      {skill}
                      <span className="text-xs opacity-60">×</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom skill input */}
            <div>
              <label className="block text-sm text-muted mb-2">Add custom skill</label>
              <div className="flex gap-2">
                <input
                  id="custom-skill"
                  className="input-field flex-1"
                  placeholder="e.g., Three.js"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      addSkill(e.target.value.trim());
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const el = document.getElementById('custom-skill');
                    if (el.value.trim()) { addSkill(el.value.trim()); el.value = ''; }
                  }}
                  className="px-4 py-3 bg-accent text-white rounded-lg text-sm hover:bg-accent/90 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <label className="block text-sm text-muted mb-3">Suggestions</label>
              <div className="flex flex-wrap gap-2">
                {SKILL_SUGGESTIONS.filter(s => !form.skills.includes(s)).map(skill => (
                  <button
                    key={skill}
                    onClick={() => addSkill(skill)}
                    className="px-3 py-1.5 rounded-full text-sm border border-border text-muted hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 - Experience */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-display text-3xl text-paper mb-1">Work experience</h2>
              <p className="text-muted text-sm">Your professional journey so far.</p>
            </div>

            {form.experience.map((exp, i) => (
              <div key={i} className="p-4 bg-surface/60 rounded-xl border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted font-medium">Position {i + 1}</span>
                  {form.experience.length > 1 && (
                    <button onClick={() => removeExp(i)} className="text-muted hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input className="input-field" placeholder="Company" value={exp.company} onChange={e => updateExp(i, 'company', e.target.value)} />
                  <input className="input-field" placeholder="Role / Title" value={exp.role} onChange={e => updateExp(i, 'role', e.target.value)} />
                </div>
                <input className="input-field" placeholder="Period (e.g. Jan 2022 – Present)" value={exp.period} onChange={e => updateExp(i, 'period', e.target.value)} />
                <textarea className="input-field resize-none" rows={3} placeholder="What did you build? What impact did you have?" value={exp.description} onChange={e => updateExp(i, 'description', e.target.value)} />
              </div>
            ))}

            <button onClick={addExp} className="flex items-center gap-2 text-accent text-sm hover:underline">
              <Plus size={14} /> Add another position
            </button>
          </div>
        )}

        {/* STEP 3 - Projects */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-display text-3xl text-paper mb-1">Your projects</h2>
              <p className="text-muted text-sm">Show what you've built. Side projects count!</p>
            </div>

            {form.projects.map((proj, i) => (
              <div key={i} className="p-4 bg-surface/60 rounded-xl border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted font-medium">Project {i + 1}</span>
                  {form.projects.length > 1 && (
                    <button onClick={() => removeProject(i)} className="text-muted hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <input className="input-field" placeholder="Project Name" value={proj.name} onChange={e => updateProject(i, 'name', e.target.value)} />
                <textarea className="input-field resize-none" rows={3} placeholder="What does it do? Why did you build it?" value={proj.description} onChange={e => updateProject(i, 'description', e.target.value)} />
                <input className="input-field" placeholder="URL (github.com/... or live link)" value={proj.url} onChange={e => updateProject(i, 'url', e.target.value)} />
                <input
                  className="input-field"
                  placeholder="Tech used (comma separated: React, Node.js, PostgreSQL)"
                  value={proj.tech?.join(', ') || ''}
                  onChange={e => updateProject(i, 'tech', e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
                />
              </div>
            ))}

            <button onClick={addProject} className="flex items-center gap-2 text-accent text-sm hover:underline">
              <Plus size={14} /> Add another project
            </button>
          </div>
        )}

        {/* STEP 4 - Publish */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in text-center">
            <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto text-4xl">
              {form.avatar_emoji}
            </div>
            <div>
              <h2 className="font-display text-3xl text-paper mb-2">Ready to go live?</h2>
              <p className="text-muted">Your portfolio will be available at:</p>
              <div className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-surface border border-border rounded-lg">
                <Globe size={14} className="text-accent" />
                <span className="font-mono text-paper text-sm">devfolio.app/<span className="text-accent">{form.username || 'your-name'}</span></span>
              </div>
            </div>

            {/* Summary */}
            <div className="text-left card space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Name</span>
                <span className="text-paper">{form.name || '—'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Skills</span>
                <span className="text-paper">{form.skills.length} selected</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Experience</span>
                <span className="text-paper">{form.experience.filter(e => e.company).length} positions</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Projects</span>
                <span className="text-paper">{form.projects.filter(p => p.name).length} projects</span>
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-sm p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                {error}
              </div>
            )}

            <button
              onClick={handlePublish}
              disabled={saving || !form.username || !form.name}
              className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 disabled:opacity-50 text-white py-4 rounded-xl font-medium text-lg transition-all"
            >
              {saving ? <><Loader2 size={18} className="animate-spin" /> Publishing...</> : <><Check size={18} /> Publish My Portfolio</>}
            </button>
          </div>
        )}

        {/* Navigation */}
        {step < 4 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <button
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="flex items-center gap-2 text-muted hover:text-paper disabled:opacity-30 transition-colors text-sm"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <button
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors group"
            >
              {step === 3 ? 'Review & Publish' : 'Continue'}
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted">Loading...</div>}>
      <CreatePageInner />
    </Suspense>
  );
}
