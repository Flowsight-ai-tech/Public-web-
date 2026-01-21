import React from 'react';

export default function SocialProof() {
  const stats = [
    { value: "10K+", label: "AI Apps Deployed" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "< 5s", label: "Avg Deploy Time" },
    { value: "$2M+", label: "Infrastructure Cost Saved" }
  ];

  const testimonials = [
    {
      quote: "We went from spending 2 weeks setting up infrastructure to deploying in 5 minutes. Game changer for our 3-person team.",
      author: "Sarah Chen",
      role: "CTO, VoiceAI",
      avatar: "SC"
    },
    {
      quote: "Finally, observability that actually helps us debug production issues. We caught 3 critical bugs before they impacted users.",
      author: "Michael Rodriguez",
      role: "Founder, DataFlow",
      avatar: "MR"
    },
    {
      quote: "Our AWS bill dropped 40% after switching. The auto-scaling just works, and we don't need a DevOps hire anymore.",
      author: "Emily Watson",
      role: "Engineering Lead, ChatKit",
      avatar: "EW"
    }
  ];

  const companies = [
    "YC", "Techstars", "500 Startups", "Accel", "A16Z"
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            Loved by builders worldwide
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all"
              >
                <p className="text-slate-300 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-slate-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
