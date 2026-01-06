import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="WildGearHub | Premium Outdoor Gear Reviews" 
        description="Expert outdoor gear reviews, comparisons, and buying guides for camping, hiking, and survival." 
      />
      {/* Hero Section */}
      <section className="relative bg-[#166534] text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-display mb-6">Master the Wild with <span className="text-[#F97316]">Professional</span> Gear</h1>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              We field-test the toughest outdoor equipment so you can explore with confidence. 
              Real reviews, no fluff, just the best gear for your next adventure.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white border-none text-lg px-8" asChild>
                <Link to="/blog">Explore Gear Guides</Link>
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-lg px-8">
                About Our Process
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Trust Badges */}
      <div className="bg-slate-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <Mountain className="text-[#166534] h-8 w-8" />
              <div>
                <h3 className="font-bold text-slate-900">Field Tested</h3>
                <p className="text-sm text-slate-600">Verified in the backcountry</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="text-[#166534] h-8 w-8" />
              <div>
                <h3 className="font-bold text-slate-900">Unbiased Reviews</h3>
                <p className="text-sm text-slate-600">No paid placements ever</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Zap className="text-[#166534] h-8 w-8" />
              <div>
                <h3 className="font-bold text-slate-900">Expert Insights</h3>
                <p className="text-sm text-slate-600">Decades of outdoor experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Featured Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Latest Gear Reviews</h2>
            <p className="mt-4 text-lg text-slate-600">Fresh from the trail - our newest deep dives.</p>
          </div>
          <Button variant="ghost" className="hidden sm:flex items-center gap-2 group" asChild>
            <Link to="/blog">View All Posts <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Card key={post.slug} className="group overflow-hidden border-slate-200 hover:shadow-lg transition-all duration-300">
              <Link to={`/blog/${post.slug}`}>
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={post.heroImage} 
                    alt={post.title} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#166534] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>
              </Link>
              <CardHeader>
                <CardTitle className="line-clamp-2 leading-tight">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[#166534] transition-colors">{post.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 line-clamp-3 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 pt-4">
                <Link to={`/blog/${post.slug}`} className="text-[#166534] font-semibold text-sm flex items-center gap-1 group/link">
                  Read Review <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
      {/* Newsletter Placeholder */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Never Miss a Gear Drop</h2>
          <p className="text-slate-400 mb-8">Get exclusive discounts and early access to our expert field tests delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white/10 border border-white/20 rounded-md px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            />
            <Button className="bg-[#F97316] hover:bg-[#EA580C] text-white border-none">Subscribe</Button>
          </div>
          <p className="text-xs text-slate-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
              <Mountain className="h-6 w-6 text-[#166534]" />
              WildGearHub
            </div>
            <nav className="flex gap-8">
              <Link to="/" className="hover:text-[#166534]">Home</Link>
              <Link to="/blog" className="hover:text-[#166534]">Blog</Link>
              <a href="#" className="hover:text-[#166534]">Privacy Policy</a>
              <a href="#" className="hover:text-[#166534]">Affiliate Disclosure</a>
            </nav>
            <p>© 2024 WildGearHub. All rights reserved.</p>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-xs text-slate-400 max-w-2xl mx-auto">
            WildGearHub is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
          </div>
        </div>
      </footer>
    </div>
  );
}