'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Code2, ArrowLeft, ExternalLink, Users } from 'lucide-react';

export default function ExplorePage() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/portfolios')
      .then(r => r.json())
      .then(data => { setPortfolios(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen py-12 px-8">
      {/* Nav */}
      <div className="max-w-4xl mx-auto mb-10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-muted hover:text-paper transition-colors">
          <ArrowLeft size={16} />
          <div className="flex items-center gap-2">
            <Code2 size={16} className="text-accent" />
            <span className="font-display text-paper">DevFolio</span>
          </div>
        </Link>
        <Link href="/create" className="bg-accent text-white text-sm px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors">
          Create yours
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="section-line" />
          <div className="flex items-center gap-3 mb-2">
            <Users size={20} className="text-accent" />
            <h1 className="font-display text-4xl text-paper">Explore portfolios</h1>
          </div>
          <p className="text-muted">Developers who built their portfolio with DevFolio.</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : portfolios.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🚀</div>
            <p className="text-muted mb-4">No portfolios yet. Be the first!</p>
            <Link href="/create" className="text-accent hover:underline text-sm">Create a portfolio →</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolios.map(({ username, created_at }) => (
              <Link key={username} href={`/${username}`}>
                <div className="card hover:border-accent/50 transition-all hover:-translate-y-1 cursor-pointer group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/40 to-purple-500/30 border border-border flex items-center justify-center text-paper font-display text-sm">
                      {username[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-paper text-sm font-medium truncate">/{username}</div>
                      <div className="text-muted text-xs">
                        {new Date(created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <ExternalLink size={12} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
