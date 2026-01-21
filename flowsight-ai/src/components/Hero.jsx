import React from 'react';

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-300">Infrastructure for AI Teams</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Deploy AI Apps<br />
            <span className="text-gradient">Without the DevOps Headache</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
            Automated infrastructure setup, deployment workflows, and observability 
            so small teams can scale AI workloads reliably in production.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="#waitlist" 
              className="w-full sm:w-auto bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-violet-500/50 glow-effect"
            >
              Get Early Access →
            </a>
            <a 
              href="#how-it-works" 
              className="w-full sm:w-auto glass-effect hover:bg-white/10 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              See How It Works
            </a>
          </div>

          {/* Social proof */}
          <p className="text-slate-400 text-sm">
            ✨ No credit card required • 🚀 Launch in minutes • 💪 Built for small teams
          </p>
        </div>

        {/* Hero visual - Floating cards */}
        <div className="mt-20 relative">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Card 1 - Deployment */}
            <div className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all animate-fade-in hover:scale-105" style={{ animationDelay: '0.1s' }}>
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">One-Click Deploy</h3>
              <p className="text-slate-400 text-sm">Push to production with automated infrastructure setup</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs text-green-400">3.2s avg deploy time</span>
              </div>
            </div>

            {/* Card 2 - Observability */}
            <div className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all animate-fade-in hover:scale-105" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-gradient-to-br from-fuchsia-500 to-fuchsia-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Real-time Monitoring</h3>
              <p className="text-slate-400 text-sm">Track performance, costs, and errors as they happen</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-blue-400">Live metrics</span>
              </div>
            </div>

            {/* Card 3 - Scale */}
            <div className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all animate-fade-in hover:scale-105" style={{ animationDelay: '0.3s' }}>
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Auto-scaling</h3>
              <p className="text-slate-400 text-sm">Handle traffic spikes without manual intervention</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-xs text-purple-400">Cost optimized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
