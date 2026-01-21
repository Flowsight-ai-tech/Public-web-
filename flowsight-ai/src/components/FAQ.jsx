import React, { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How is Flowsight different from AWS/GCP?",
      answer: "While AWS and GCP are powerful, they require deep DevOps knowledge. Flowsight abstracts away the complexity - you get production-ready infrastructure without writing terraform or kubernetes configs. Think of us as a layer on top that makes deployment simple."
    },
    {
      question: "What AI frameworks do you support?",
      answer: "We support all major frameworks: PyTorch, TensorFlow, JAX, Hugging Face, LangChain, and more. If it runs in Docker, it runs on Flowsight."
    },
    {
      question: "How does pricing work after the free tier?",
      answer: "You only pay for what you use - compute time, storage, and bandwidth. The Growth plan at $99/mo includes generous limits. Most teams stay under $200/mo even at scale. No surprise bills."
    },
    {
      question: "Can I migrate my existing AI app?",
      answer: "Yes! Migration typically takes under 30 minutes. We provide step-by-step guides for common setups. Our team can also help with migration on Enterprise plans."
    },
    {
      question: "What about data security and compliance?",
      answer: "All data is encrypted at rest and in transit. We're SOC 2 Type II certified and GDPR compliant. Enterprise plans include dedicated infrastructure and custom compliance requirements."
    },
    {
      question: "Do you offer a money-back guarantee?",
      answer: "Yes! Try Growth risk-free for 14 days. If you're not satisfied, we'll refund 100% - no questions asked."
    }
  ];

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked
            <span className="text-gradient"> Questions</span>
          </h2>
          <p className="text-xl text-slate-300">
            Everything you need to know about Flowsight
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-effect rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-5 flex justify-between items-center hover:bg-white/5 transition-all text-left"
              >
                <span className="font-semibold text-lg pr-8">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-violet-400 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-400 mb-4">Still have questions?</p>
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-semibold transition-colors"
          >
            Get in touch
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
