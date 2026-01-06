import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, ShoppingCart, ExternalLink, Star, Award, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
export function PostDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <p className="text-slate-600 mb-8">Sorry, the article you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/">Return Home</Link>
        </Button>
      </div>
    );
  }
  const isEditorsChoice = post.rating >= 9.2;
  return (
    <div className="min-h-screen bg-white">
      <SEO title={`${post.title}`} description={post.excerpt} article slug={`blog/${post.slug}`} />
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12">
          {/* Article Header */}
          <div className="max-w-4xl mx-auto">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#166534] mb-8 transition-colors group">
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Blog
            </Link>
            <div className="mb-6 flex items-center gap-4">
              <span className="bg-[#166534]/10 text-[#166534] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {post.category}
              </span>
              <span className="text-slate-400 text-sm">
                {format(new Date(post.pubDate), 'MMMM d, yyyy')}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-8 leading-tight tracking-tight">
              {post.title}
            </h1>
          </div>
          {/* Hero Image */}
          <div className="mb-12">
            <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
              <img
                src={post.heroImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Content Layout */}
          <div className="flex flex-col lg:flex-row gap-12">
            <article className="max-w-3xl flex-1">
              {/* Quick Verdict Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-12 shadow-sm relative overflow-hidden">
                {isEditorsChoice && (
                  <div className="absolute top-0 right-0 bg-emerald-600 text-white px-4 py-1 text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-md">
                    <Award className="h-3 w-3" /> Editor's Choice
                  </div>
                )}
                <div className="flex items-center gap-2 mb-4 text-slate-900">
                  <Shield className="h-5 w-5 text-[#F97316]" />
                  <h3 className="text-xl font-bold uppercase tracking-tight">The Verdict</h3>
                </div>
                <p className="text-slate-800 leading-relaxed mb-8 italic text-xl font-medium">
                  "{post.excerpt}"
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="flex-1 bg-[#F97316] hover:bg-[#EA580C] text-white py-7 text-lg font-bold shadow-lg" asChild>
                    <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                      <ShoppingCart className="mr-2 h-5 w-5" /> Check Price on Amazon
                    </a>
                  </Button>
                </div>
              </div>
              {/* Specs */}
              <div className="mb-16">
                <ComparisonTable specs={post.specs} />
              </div>
              {/* Body Content */}
              <div
                className="prose prose-slate prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 text-slate-700 leading-[1.8] tracking-normal space-y-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              {/* Pros & Cons */}
              <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50 rounded-3xl p-10 border border-slate-200 shadow-inner">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2 text-[#166534] mb-8 uppercase tracking-wider">
                    <CheckCircle2 className="h-6 w-6" /> Why Buy
                  </h3>
                  <ul className="space-y-5">
                    {post.pros.map((pro, idx) => (
                      <li key={idx} className="flex gap-4 text-slate-700 text-base">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-[#166534] flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2 text-red-600 mb-8 uppercase tracking-wider">
                    <XCircle className="h-6 w-6" /> Cons
                  </h3>
                  <ul className="space-y-5">
                    {post.cons.map((con, idx) => (
                      <li key={idx} className="flex gap-4 text-slate-700 text-base">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-red-600 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Rating Section */}
              <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                 <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                 <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-3xl font-bold font-display tracking-tight">Overall Performance</h3>
                        <p className="text-slate-400 mt-1">Tested in 48 individual metrics</p>
                      </div>
                      <div className="bg-[#F97316] text-white w-20 h-20 rounded-2xl flex flex-col items-center justify-center shadow-2xl rotate-3">
                        <span className="text-3xl font-black">{post.rating}</span>
                        <span className="text-[10px] font-bold uppercase">Score</span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-lg leading-relaxed mb-10">
                      Our field team spent exhaustive hours validating every claim. For the price point, this gear offers {post.rating >= 9 ? 'unparalleled' : 'solid'} performance in rugged environments.
                    </p>
                    <div className="flex gap-1.5 mb-10">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("h-7 w-7", i < Math.floor(post.rating / 2) ? "fill-[#F97316] text-[#F97316]" : "text-slate-700")} />
                      ))}
                    </div>
                    <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 py-8 text-xl font-black tracking-tight" asChild>
                      <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                        BEST PRICE ON AMAZON <ExternalLink className="ml-2 h-5 w-5" />
                      </a>
                    </Button>
                 </div>
              </div>
            </article>
            {/* Sticky Sidebar */}
            <aside className="lg:w-80 space-y-8">
              <div className="sticky top-24">
                <div className="bg-[#0F172A] text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden border border-white/5">
                  <div className="absolute top-0 right-0 p-3 bg-orange-600 text-[10px] font-black uppercase tracking-widest -rotate-12 translate-x-3 -translate-y-2 shadow-lg">
                    Verified
                  </div>
                  <h4 className="text-xl font-bold mb-4 font-display">Gear Specialist</h4>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    Tested by experts with 15+ years of alpine experience. We don't just review; we explore.
                  </p>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-12 group" asChild>
                    <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                      View Deal <ExternalLink className="ml-2 h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {/* Mobile Floating CTA */}
      <div className="fixed bottom-6 left-0 right-0 px-4 z-50 lg:hidden">
        <Button className="w-full h-16 bg-[#F97316] hover:bg-[#EA580C] text-white shadow-2xl rounded-2xl text-lg font-black border-4 border-white active:scale-95 transition-transform" asChild>
          <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
            <ShoppingCart className="mr-2 h-6 w-6" /> BUY ON AMAZON
          </a>
        </Button>
      </div>
      <Footer />
    </div>
  );
}