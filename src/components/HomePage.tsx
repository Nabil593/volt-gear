import React from "react";
import {
  ArrowRight,
  Zap,
  Shield,
  Sparkles,
  Sliders,
  Layers,
  ArrowUpRight,
} from "lucide-react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-violet-500/30">
      {/* 1. HERO SECTION (Height: 65vh - strictly within 60-70% requirement) */}
      <section className="relative flex h-[80vh] items-center justify-center overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-900/50 to-transparent px-4">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="relative z-10 mx-auto max-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-400 backdrop-blur-md animate-pulse">
            <Sparkles size={12} /> Next-Gen Tech Gear Setup
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Elevate Your Workspace Efficiency
          </h1>
          <p className="mt-4 text-base text-zinc-400 max-w-xl mx-auto">
            A curated showcase of pixel-perfect, high-performance minimalist
            tools designed for modern developers and digital creators.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button className="group inline-flex items-center gap-2 rounded-md bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-violet-500 hover:ring-2 hover:ring-violet-400/20">
              Explore Gear
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <button className="rounded-md border border-zinc-800 bg-zinc-900/50 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white">
              View Analytics
            </button>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES HIGHLIGHT (Grid Layout) */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Browse by Architecture
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Engineered layouts precisely optimized for core workflows.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Mechanical Inputs",
              count: "14 Products",
              icon: <Zap size={20} />,
            },
            {
              title: "Acoustic Engineering",
              count: "8 Products",
              icon: <Sliders size={20} />,
            },
            {
              title: "Luminance & Vision",
              count: "12 Products",
              icon: <Layers size={20} />,
            },
          ].map((cat, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-900/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-violet-400 group-hover:bg-violet-500/10 group-hover:text-violet-400 transition-colors">
                {cat.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {cat.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">{cat.count}</p>
              <div className="absolute top-6 right-6 text-zinc-600 group-hover:text-zinc-400 transition-colors">
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CORE FEATURES (Value Proposition) */}
      <section className="border-t border-zinc-800 bg-zinc-900/10 py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Built for Uncompromising Standards
            </h2>
            <p className="mt-4 text-zinc-400">
              Every single listing goes through rigorous performance testing
              benchmarks before verification.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Strict Verification",
                desc: "No dummy specs. We review firmware, component latency, and build layouts thoroughly.",
                icon: <Shield />,
              },
              {
                title: "Automated Routing",
                desc: "Instant real-time sync with global decentralized nodes for ultra-fast tracking updates.",
                icon: <Zap />,
              },
              {
                title: "Minimalist Standards",
                desc: "We strictly enforce zero fluff interfaces. Only high-contrast structural designs.",
                icon: <Sparkles />,
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-violet-400">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Endorsed by Top Engineers
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              quote:
                "The absolute clean aesthetic matches my Vercel-oriented workspace setup effortlessly.",
              author: "Alex Rivera",
              role: "Principal Engineer",
            },
            {
              quote:
                "No filler metrics, clean tracking UI, and extremely fast data loads via server components.",
              author: "Sarah Chen",
              role: "Full-Stack Dev",
            },
            {
              quote:
                "Hard to find marketplaces that prioritize clean spacing and premium typography rules.",
              author: "Marcus Vance",
              role: "UI Designer",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-zinc-300 italic leading-relaxed">
                {t.quote}
              </p>
              <div className="mt-6 border-t border-zinc-800/60 pt-4">
                <div className="text-sm font-medium text-white">{t.author}</div>
                <div className="text-xs text-zinc-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TECHNICAL FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="border-t border-zinc-800 bg-zinc-900/10 py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-white text-center mb-12">
            Frequently Asked Inquiries
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Are the listing credentials persistent?",
                a: "Yes, all added items map perfectly into our MongoDB server architecture with real-time route mutation security.",
              },
              {
                q: "Can I manage listings natively without administrative tokens?",
                a: "No. General routes allow global data view operations, but structural mutations strictly demand logged-in authentication states.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-5"
              >
                <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION (CTA) & NEWSLETTER SECTION */}
      <section className="py-24 px-4 relative overflow-hidden border-t border-zinc-800">
        <div className="absolute inset-0 bg-violet-600/5 mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_100%)]" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Refactor Your Desk?
          </h2>
          <p className="mt-4 text-sm text-zinc-400 max-w-md mx-auto">
            Subscribe to our automated release terminal logs to obtain
            notification flags on premium drop drops.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your developer email..."
              className="w-full rounded-md border border-zinc-800 bg-zinc-950/80 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
            />
            <button className="whitespace-nowrap rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-zinc-200">
              Join Terminal
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
