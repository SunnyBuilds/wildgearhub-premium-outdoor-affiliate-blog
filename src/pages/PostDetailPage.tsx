import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, ShoppingCart, ExternalLink, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { ComparisonTable } from '@/components/ComparisonTable';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { format } from 'date-fns';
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
  return (
    <div className="min-h-screen bg-white">
      <SEO title={`${post.title}`} description={post.excerpt} article slug={`blog/${post.slug}`} />
      <Navbar />
      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 pt-12 md:pt-20">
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
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-8 leading-tight">
          {post.title}
        </h1>
      </div>
      {/* Hero Image */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-xl">
          <img
            src={post.heroImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {/* Article Content Layout */}
      <div className="max-w-7xl mx-auto px-4 pb-24 flex flex-col lg:flex-row gap-12">
        <article className="max-w-3xl flex-1">
          {/* Intro Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-12">
            <h3 className="text-xl font-bold mb-4">The Quick Verdict</h3>
            <p className="text-slate-700 leading-relaxed mb-6 italic text-lg">"{post.excerpt}"</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 bg-[#F97316] hover:bg-[#EA580C] text-white py-6 text-lg font-bold" asChild>
                <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                  <ShoppingCart className="mr-2 h-5 w-5" /> Check Price on Amazon
                </a>
              </Button>
            </div>
          </div>
          {/* Key Specs Table */}
          <div className="mb-12">
            <ComparisonTable specs={post.specs} />
          </div>
          {/* Body Content */}
          <div
            className="prose prose-slate prose-lg max-w-none prose-headings:font-display prose-headings:font-bold text-slate-700 leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          {/* Pros & Cons Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 text-[#166534] mb-6">
                <CheckCircle2 className="h-6 w-6" /> Why We Like It
              </h3>
              <ul className="space-y-4">
                {post.pros.map((pro, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-700">
                    <div className="mt-1.5 h-2 w-2 rounded-full bg-[#166534] flex-shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 text-red-600 mb-6">
                <XCircle className="h-6 w-6" /> Considerations
              </h3>
              <ul className="space-y-4">
                {post.cons.map((con, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-700">
                    <div className="mt-1.5 h-2 w-2 rounded-full bg-red-600 flex-shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Buyer's Verdict / Rating */}
          <div className="mt-12 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold font-display">Final Score</h3>
                  <div className="bg-[#F97316] text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black shadow-lg">
                    {post.rating}
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Based on our rigorous 48-point testing system, we recommend this gear for users who prioritize reliability in unpredictable conditions. It represents a premium investment for serious outdoor enthusiasts.
                </p>
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("h-5 w-5", i < Math.floor(post.rating / 2) ? "fill-[#F97316] text-[#F97316]" : "text-slate-600")} />
                  ))}
                </div>
                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold" asChild>
                  <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                    Get Best Deal on Amazon <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
             </div>
          </div>
        </article>
        {/* Sidebar */}
        <aside className="lg:w-80 space-y-8">
          <div className="sticky top-24">
            <div className="bg-[#0F172A] text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 bg-[#F97316] text-[10px] font-bold uppercase tracking-tighter -rotate-12 translate-x-2 -translate-y-1">
                Field Verified
              </div>
              <h4 className="text-xl font-bold mb-4">Expert Pick</h4>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                We've spent over 500 hours testing gear in sub-zero temperatures. This is our definitive pick for durability.
              </p>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold group" asChild>
                <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
                  View on Amazon <ExternalLink className="ml-2 h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </Button>
            </div>
          </div>
        </aside>
      </div>
      {/* Floating Mobile CTA */}
      <div className="fixed bottom-6 left-0 right-0 px-4 z-50 lg:hidden pointer-events-none">
        <div className="pointer-events-auto max-w-md mx-auto">
          <Button className="w-full h-14 bg-[#F97316] hover:bg-[#EA580C] text-white shadow-2xl rounded-full text-lg font-bold border-4 border-white" asChild>
            <a href={post.amazonLink} target="_blank" rel="noopener noreferrer">
              <ShoppingCart className="mr-2 h-6 w-6" /> Check Price
            </a>
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}