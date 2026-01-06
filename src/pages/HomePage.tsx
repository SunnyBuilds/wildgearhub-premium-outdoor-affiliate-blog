import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
export function HomePage() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Premium Outdoor Gear Reviews" 
        description="Expert outdoor gear reviews, comparisons, and buying guides for camping, hiking, and survival." 
      />
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-slate-900 text-white py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                Master the Wild with <span className="text-[#F97316]">Field-Tested</span> Gear
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                We test the toughest outdoor equipment in real-world conditions so you can explore with absolute confidence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white px-8" asChild>
                  <Link to="/blog">Explore Gear Guides</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-8" asChild>
                  <Link to="/about">Our Process</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Trust Bar */}
        <section className="bg-slate-50 border-b py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <Mountain className="text-[#166534] h-8 w-8 shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-900">True Field Tests</h3>
                  <p className="text-sm text-slate-600">Verified in backcountry conditions</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-[#166534] h-8 w-8 shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-900">Unbiased Picks</h3>
                  <p className="text-sm text-slate-600">No paid placement, ever</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Zap className="text-[#166534] h-8 w-8 shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-900">Expert Insights</h3>
                  <p className="text-sm text-slate-600">Decades of trail experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Posts */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Latest Gear Reviews</h2>
              <p className="mt-4 text-lg text-slate-600">Our most recent deep dives into the year's best equipment.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex group" asChild>
              <Link to="/blog">View All Posts <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.slug} className="group overflow-hidden border-slate-200 transition-shadow hover:shadow-xl">
                <Link to={`/blog/${post.slug}`}>
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={post.heroImage}
                      alt={post.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#166534] text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                        {post.category}
                      </span>
                    </div>
                  </div>
                </Link>
                <CardHeader>
                  <CardTitle className="text-xl line-clamp-2 leading-tight group-hover:text-[#166534] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 line-clamp-2 text-sm">
                    {post.description}
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Link to={`/blog/${post.slug}`} className="text-[#166534] font-semibold text-xs flex items-center gap-1 group/link">
                    Read Review <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}