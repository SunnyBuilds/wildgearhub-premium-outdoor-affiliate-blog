import React from 'react';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Mountain, ShieldCheck, Microscope, HeartHandshake } from 'lucide-react';
export function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO title="About WildGearHub" description="Our mission, testing methodology, and team expertise." />
      <Navbar />
      <main className="flex-grow py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-slate-900 mb-8 text-center">Field Tested. <br/><span className="text-[#166534]">Backcountry Verified.</span></h1>
          <div className="prose prose-slate prose-lg max-w-none text-slate-700">
            <p>
              WildGearHub was founded with a single mission: to provide the most rigorous, honest, and practical outdoor gear reviews on the internet. We don't just look at spec sheets; we live with the gear in the mountains, forests, and deserts where it belongs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-16 not-prose">
              <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border">
                <Microscope className="h-10 w-10 text-[#166534] mb-4" />
                <h3 className="font-bold mb-2">Scientific Testing</h3>
                <p className="text-sm text-slate-600">We measure weight, waterproofness, and durability using consistent methodologies.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border">
                <Mountain className="h-10 w-10 text-[#166534] mb-4" />
                <h3 className="font-bold mb-2">Backcountry Ready</h3>
                <p className="text-sm text-slate-600">Every piece of gear is tested in its intended environment, not just in a lab.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border">
                <ShieldCheck className="h-10 w-10 text-[#166534] mb-4" />
                <h3 className="font-bold mb-2">100% Unbiased</h3>
                <p className="text-sm text-slate-600">We never accept payment for positive reviews. If it's bad, we say it's bad.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border">
                <HeartHandshake className="h-10 w-10 text-[#166534] mb-4" />
                <h3 className="font-bold mb-2">Reader Funded</h3>
                <p className="text-sm text-slate-600">We earn through affiliate links at no cost to you, keeping our content free and independent.</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Integrity Commitment</h2>
            <p>
              When you buy gear through our links, we may earn a small commission. This is our primary source of revenue and it allows us to buy the gear we test ourselves. We do not accept free samples from brands in exchange for a review; we buy most gear at retail price to ensure our experience matches yours.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}