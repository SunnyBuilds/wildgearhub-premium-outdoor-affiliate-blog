import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, ShieldCheck, Zap, Tent, Footprints, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
export function HomePage() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);
  const categories = [
    { name: 'Tents & Shelter', icon: Tent, path: '/tags/Tents', color: 'bg-emerald-500' },
    { name: 'Footwear', icon: Footprints, path: '/tags/Footwear', color: 'bg-orange-500' },
    { name: 'Backpacks', icon: Package, path: '/tags/Backpacking', color: 'bg-blue-500' },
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
        <section className="relative bg-slate-900 text-white py-24 lg:py-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1600" 
              className="w-full h-full object-cover opacity-60"
              alt="Mountain wilderness"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                Master the Wild with <span className="text-[#F97316]">Field-Tested</span> Gear
              </h1>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                We torture-test the toughest outdoor equipment in alpine conditions so you can explore the backcountry with absolute confidence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white px-10 h-14 text-lg font-bold" asChild>
                  <Link to="/blog">Explore Gear Guides</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 px-10 h-14 text-lg" asChild>
                  <Link to="/about">Our Testing Process</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Categories Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 font-display">Popular Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <Link key={cat.name} to={cat.path}>
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:shadow-xl hover:border-slate-200"
                  >
                    <div className={`${cat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110`}>
                      <cat.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-1 group-hover:text-slate-900">
                      Browse Reviews <ArrowRight className="h-3 w-3" />
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        {/* Featured Posts */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display">Latest Gear Deep-Dives</h2>
                <p className="mt-4 text-lg text-slate-600">Our most recent field tests and performance comparisons.</p>
              </div>
              <Button variant="ghost" className="group" asChild>
                <Link to="/blog">View All Posts <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <motion.div key={post.slug} whileHover={{ y: -8 }}>
                  <Card className="h-full overflow-hidden border-slate-200 transition-shadow hover:shadow-2xl bg-white">
                    <Link to={`/blog/${post.slug}`}>
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={post.heroImage}
                          alt={post.title}
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-[#166534] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                            {post.category}
                          </span>
                        </div>
                        <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-bold">
                          {post.rating}/10
                        </div>
                      </div>
                    </Link>
                    <CardHeader>
                      <CardTitle className="text-xl line-clamp-2 leading-tight group-hover:text-[#166534] transition-colors font-display">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 line-clamp-2 text-sm leading-relaxed">
                        {post.description}
                      </p>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Link to={`/blog/${post.slug}`} className="text-[#166534] font-bold text-xs flex items-center gap-1 group/link">
                        Full Review <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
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