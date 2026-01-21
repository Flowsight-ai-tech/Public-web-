import React, { useState } from 'react';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, this would send to your backend
    console.log('Waitlist signup:', { email, company });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
      setCompany('');
    }, 3000);
  };

  return (
    <section id="waitlist" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-violet-500/10 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto relative">
        <div className="glass-effect p-12 rounded-3xl text-center glow-effect">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Ship Your AI App?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Join the waitlist and be the first to deploy with Flowsight AI
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-6 py-4 rounded-xl bg-slate-950/50 border border-white/10 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all text-white placeholder-slate-500"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name (optional)"
                  className="w-full px-6 py-4 rounded-xl bg-slate-950/50 border border-white/10 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all text-white placeholder-slate-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-violet-500/50"
              >
                Join the Waitlist →
              </button>
              <p className="text-slate-400 text-sm mt-4">
                🎉 Early access coming soon • No spam, ever
              </p>
            </form>
          ) : (
            <div className="animate-fade-in">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">You're on the list! 🎉</h3>
              <p className="text-slate-300">We'll reach out soon with early access details.</p>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-gradient mb-1">10min</div>
              <div className="text-slate-400 text-sm">Average setup time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gradient mb-1">0</div>
              <div className="text-slate-400 text-sm">DevOps required</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gradient mb-1">100%</div>
              <div className="text-slate-400 text-sm">Production ready</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
