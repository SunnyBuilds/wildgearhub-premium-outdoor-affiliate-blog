import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, Tent, Footprints, Package, Star, ShieldCheck, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
export function HomePage() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);
  const bestOfSeason = [...BLOG_POSTS].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const categories = [
    { name: 'Tents & Shelter', icon: Tent, path: '/tags/Tents', color: 'bg-emerald-600' },
    { name: 'Footwear', icon: Footprints, path: '/tags/Footwear', color: 'bg-orange-600' },
    { name: 'Backpacks', icon: Package, path: '/tags/Backpacking', color: 'bg-blue-600' },
  ];
  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="Premium Outdoor Gear Reviews"
        description="Expert outdoor gear reviews, comparisons, and buying guides for camping, hiking, and survival."
      />
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
              className="w-full h-full object-cover scale-105"
              alt="Mountain wilderness"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-600/20 backdrop-blur-md border border-emerald-500/30 px-4 py-1.5 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8">
                <ShieldCheck className="h-4 w-4" /> 2024 Field Guide
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.05] tracking-tight">
                Gear Built for the <span className="text-[#F97316]">Unknown</span>.
              </h1>
              <p className="text-xl md:text-2xl text-slate-200 mb-12 leading-relaxed max-w-2xl font-medium opacity-90">
                We torture-test premium outdoor equipment in sub-zero alpine conditions so you can explore the backcountry with absolute confidence.
              </p>
              <div className="flex flex-wrap gap-5">
                <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white px-12 h-16 text-xl font-black rounded-xl shadow-2xl shadow-orange-950/20" asChild>
                  <Link to="/blog">Browse Reviews</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-12 h-16 text-xl rounded-xl backdrop-blur-md" asChild>
                  <Link to="/about">Our Process</Link>
                </Button>
              </div>
            </motion.div>
          </div>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 hidden md:block"
          >
            <ChevronDown className="h-8 w-8" />
          </motion.div>
        </section>
        {/* Categories */}
        <section className="py-20 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-display tracking-tight">Expert Guides</h2>
              <p className="text-slate-500 text-lg">Detailed reviews curated by activity.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <Link key={cat.name} to={cat.path}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -8 }}
                    className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 p-10 transition-all hover:shadow-2xl hover:border-slate-200"
                  >
                    <div className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 transition-transform group-hover:rotate-6 shadow-lg`}>
                      <cat.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 font-display tracking-tight">{cat.name}</h3>
                    <p className="text-slate-500 flex items-center gap-2 group-hover:text-slate-900 font-semibold transition-colors">
                      Explore All <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        {/* Best of Season Comparison Teaser */}
        <section className="py-20 md:py-32 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-6">Best of the Season</h2>
                <p className="text-slate-400 text-xl leading-relaxed">The highest rated gear currently in our testing cycle. These pieces are 100% field-verified.</p>
              </div>
              <Button className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-6 text-lg font-bold" asChild>
                <Link to="/blog">View Full Rankings</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {bestOfSeason.map((item, i) => (
                <div key={item.slug} className="bg-slate-800/50 backdrop-blur border border-white/5 rounded-3xl p-8 hover:bg-slate-800 transition-colors">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-emerald-500 font-black text-4xl">0{i+1}</span>
                    <div className="bg-orange-600 text-[10px] font-black px-2 py-1 rounded-sm uppercase">Rating: {item.rating}</div>
                  </div>
                  <h4 className="text-2xl font-bold mb-4 font-display line-clamp-2 leading-tight">{item.title}</h4>
                  <p className="text-slate-400 text-sm mb-8 line-clamp-2 leading-relaxed">{item.description}</p>
                  <Link to={`/blog/${item.slug}`} className="flex items-center gap-2 text-white font-bold text-sm group">
                    Full Spec Breakdown <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Latest Feed */}
        <section className="bg-slate-50 py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-display">Latest Field Reports</h2>
                <p className="mt-6 text-xl text-slate-600">Our most recent deep-dives and performance comparisons.</p>
              </div>
              <Button variant="ghost" className="group text-lg font-bold hover:bg-transparent px-0" asChild>
                <Link to="/blog">All Posts <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" /></Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <motion.div key={post.slug} whileHover={{ y: -10 }}>
                  <Card className="h-full overflow-hidden border-slate-200 transition-shadow hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] bg-white rounded-3xl group">
                    <Link to={`/blog/${post.slug}`}>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <img
                          src={post.heroImage}
                          alt={post.title}
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-6 left-6">
                          <span className="bg-[#166534] text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                            {post.category}
                          </span>
                        </div>
                        <div className="absolute bottom-6 right-6 bg-slate-900/90 backdrop-blur-sm text-white w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black shadow-xl border border-white/10">
                          {post.rating}
                        </div>
                      </div>
                    </Link>
                    <CardHeader className="pt-8 px-8">
                      <CardTitle className="text-2xl line-clamp-2 leading-tight group-hover:text-[#166534] transition-colors font-display tracking-tight">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                      <p className="text-slate-600 line-clamp-2 text-base leading-relaxed opacity-80">
                        {post.description}
                      </p>
                    </CardContent>
                    <CardFooter className="pt-0 pb-8 px-8">
                      <Link to={`/blog/${post.slug}`} className="text-[#166534] font-black text-sm flex items-center gap-2 group/link uppercase tracking-widest">
                        Read Full Test <ArrowRight className="h-4 w-4 group-hover/link:translate-x-2 transition-transform" />
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}