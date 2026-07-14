import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* হেডার */}
        <div className="space-y-4 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">
            Our Mission
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mt-2">
            About VoltGear
          </h1>
          <p className="text-neutral-400 text-base leading-relaxed">
            VoltGear is a premium, curated marketplace built specifically for
            hardware enthusiasts, developers, and power users who demand
            high-performance equipment.
          </p>
        </div>

        {/* কোর ভ্যালুস গ্রিড */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-neutral-900">
          <div className="p-6 rounded-xl border border-neutral-900 bg-neutral-900/10 space-y-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              The Problem
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Finding pristine, verified custom mechanical keyboards or reliable
              secondary GPUs on generic public marketplaces is risky,
              disorganized, and full of unverified listings.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-neutral-900 bg-neutral-900/10 space-y-2">
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider">
              Our Solution
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We provide a decentralized feel with centralized trust. With
              transparent condition logging, specification tracking, and
              escrow-backed expectations, we bridge the gap for builders.
            </p>
          </div>
        </div>

        {/* আমাদের ফিলোসফি */}
        <div className="border border-neutral-900 bg-neutral-900/5 p-6 md:p-8 rounded-2xl space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">
            Pixel-Perfect Standard
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            We believe that the tools you use directly impact the quality of the
            work you produce. Whether it is an aluminum-case 65% keyboard, a
            clean developer macro pad, or a high-end desktop workstation
            component, VoltGear makes premium gear accessible to everyone.
          </p>
          <div className="pt-2">
            <Link
              href="/explore"
              className="text-xs font-medium text-blue-500 hover:underline"
            >
              Browse the Marketplace &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
