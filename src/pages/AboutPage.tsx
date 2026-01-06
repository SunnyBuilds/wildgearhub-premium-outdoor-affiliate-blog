import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Mountain, ShieldCheck, Microscope, HeartHandshake, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SEO title="About WildGearHub" description="Our mission, testing methodology, and team expertise." />
      <Navbar />
      <main className="flex-grow py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-10 text-center font-display tracking-tight leading-none">
              Field Tested. <br/><span className="text-[#166534]">Backcountry Verified.</span>
            </h1>
            <div className="prose prose-slate prose-xl max-w-none text-slate-600 leading-relaxed mb-20 text-center italic">
              "WildGearHub was founded with a single mission: to provide the most rigorous, honest, and practical outdoor gear reviews on the internet."
            </div>
            <div className="prose prose-slate prose-lg max-w-none text-slate-700 mb-20">
              <p>
                We don't just look at spec sheets; we live with the gear in the mountains, forests, and deserts where it belongs. Every piece of equipment reviewed here has survived at least 48 hours of continuous field use by professionals.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-20">
              <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-2">
                <div className="bg-[#166534]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Microscope className="h-8 w-8 text-[#166534]" />
                </div>
                <h3 className="font-bold text-xl mb-3 font-display">Scientific Testing</h3>
                <p className="text-sm text-slate-500 leading-relaxed">We measure weight, waterproofness, and durability using strict, repeatable methodologies in alpine environments.</p>
              </div>
              <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-2">
                <div className="bg-[#166534]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Mountain className="h-8 w-8 text-[#166534]" />
                </div>
                <h3 className="font-bold text-xl mb-3 font-display">Backcountry Ready</h3>
                <p className="text-sm text-slate-500 leading-relaxed">Every piece of gear is tested in its intended harsh environment, not just on a carpeted showroom floor.</p>
              </div>
              <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-2">
                <div className="bg-[#F97316]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="h-8 w-8 text-[#F97316]" />
                </div>
                <h3 className="font-bold text-xl mb-3 font-display">100% Unbiased</h3>
                <p className="text-sm text-slate-500 leading-relaxed">We never accept payment for positive reviews. If a product fails to meet standards, we report it exactly as it is.</p>
              </div>
              <div className="flex flex-col items-center text-center p-10 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-2">
                <div className="bg-[#F97316]/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <HeartHandshake className="h-8 w-8 text-[#F97316]" />
                </div>
                <h3 className="font-bold text-xl mb-3 font-display">Reader Funded</h3>
                <p className="text-sm text-slate-500 leading-relaxed">We earn through affiliate links at no cost to you, keeping our content independent and 100% free for everyone.</p>
              </div>
            </div>
            {/* Affiliate Trust Box */}
            <div className="bg-[#F97316]/5 border-2 border-dashed border-[#F97316]/20 rounded-3xl p-10 mb-20">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 font-display flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#F97316]" /> Transparency Disclosure
              </h3>
              <p className="text-slate-600 leading-relaxed text-base">
                WildGearHub participates in the Amazon Services LLC Associates Program. When you click our links and make a purchase, we may earn a small commission. This revenue allows us to buy the equipment we test at retail price, ensuring our experience matches yours. We do not accept free product samples in exchange for reviews.
              </p>
            </div>
            {/* Contact Section */}
            <div className="text-center py-20 border-t border-slate-100">
              <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Have a question?</h2>
              <p className="text-slate-500 mb-10 text-lg">Whether you're a reader with a gear question or a brand interested in a field test, we'd love to hear from you.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button className="bg-[#166534] hover:bg-[#114b27] h-14 px-8 font-bold text-lg" asChild>
                  <a href="mailto:hello@wildgearhub.com">
                    <Mail className="mr-2 h-5 w-5" /> Contact Our Team
                  </a>
                </Button>
                <Button variant="outline" className="h-14 px-8 font-bold text-lg" asChild>
                  <Link to="/blog">
                    <MessageSquare className="mr-2 h-5 w-5" /> Browse All Reviews
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}