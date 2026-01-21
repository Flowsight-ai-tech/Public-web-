import React from 'react';

export default function Story() {
  return (
    <section id="story" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <div className="glass-effect p-12 rounded-3xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8">
              <span className="text-sm text-violet-300 font-medium">Our Story</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built from Real Pain Points
            </h2>

            {/* Story content */}
            <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
              <p>
                At an AI startup, I owned the infrastructure and deployment workflow end-to-end. 
                I helped the team move from <span className="text-white font-semibold">manual, fragile setups</span> to 
                a stable production environment, which made releases more predictable and reduced time 
                wasted on operational issues.
              </p>

              <p>
                Through this work, I saw a <span className="text-white font-semibold">recurring problem</span> across 
                small teams: <span className="text-gradient font-semibold">shipping fast is easy, but operating reliably 
                and cost-effectively becomes painful</span> as soon as real users and real workloads arrive.
              </p>

              <div className="bg-slate-950/50 border border-violet-500/20 rounded-xl p-6 my-8">
                <p className="text-violet-300 italic">
                  "Small teams shouldn't need a dedicated DevOps engineer to run AI in production. 
                  The infrastructure should just work."
                </p>
              </div>

              <p>
                That experience shaped my direction—I want to build a company focused on 
                making it <span className="text-white font-semibold">easier for teams to deploy, scale, 
                and run AI products in production</span> without needing a large DevOps team.
              </p>
            </div>

            {/* Founder info */}
            <div className="flex items-center gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-2xl font-bold">
                F
              </div>
              <div>
                <div className="font-semibold text-lg">Flowsight Team</div>
                <div className="text-slate-400">Building infrastructure for AI teams</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
