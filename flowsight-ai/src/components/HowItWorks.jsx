import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect Your Code",
      description: "Link your GitHub repo. We'll detect your AI stack automatically.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      number: "02",
      title: "Auto-Configure",
      description: "We set up infrastructure, databases, caching, and monitoring for you.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      number: "03",
      title: "Deploy & Monitor",
      description: "Push to deploy. Track everything from one dashboard. Scale automatically.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">3 Steps</span> to Production
          </h2>
          <p className="text-xl text-slate-300">
            From zero to deployed AI app in under 10 minutes
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-24 left-1/2 w-full h-0.5 bg-gradient-to-r from-violet-500/50 to-fuchsia-500/50"></div>
              )}
              
              <div className="glass-effect p-8 rounded-2xl hover:bg-white/10 transition-all relative z-10 hover:scale-105">
                <div className="text-6xl font-bold text-violet-500/20 mb-4">{step.number}</div>
                <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mb-6 text-white">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Code example */}
        <div className="glass-effect p-8 rounded-2xl max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-400">Deploy with one command</span>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
          </div>
          <div className="bg-slate-950/50 rounded-lg p-6 font-mono text-sm">
            <div className="text-slate-500">$ git push flowsight main</div>
            <div className="text-green-400 mt-2">✓ Building container...</div>
            <div className="text-green-400">✓ Setting up infrastructure...</div>
            <div className="text-green-400">✓ Deploying to production...</div>
            <div className="text-violet-400 mt-2">🚀 Live at: https://your-app.flowsight.ai</div>
          </div>
        </div>
      </div>
    </section>
  );
}
