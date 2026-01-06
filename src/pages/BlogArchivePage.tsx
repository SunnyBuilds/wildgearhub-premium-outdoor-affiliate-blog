import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Tag, X, Filter } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
export function BlogArchivePage() {
  const [search, setSearch] = useState("");
  const filteredPosts = BLOG_POSTS.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase()) ||
    post.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <SEO title="Gear Review Archive" description="Browse all our professional outdoor gear reviews and field tests." />
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-12 md:py-20">
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-display tracking-tight">Gear Archive</h1>
              <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
                Field-tested reports on premium outdoor equipment. Search our database to find the right gear for your next summit or weekend trek.
              </p>
            </div>
            <div className="relative mb-16 max-w-xl group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-[#166534] transition-colors" />
              </div>
              <Input
                className="pl-12 pr-12 py-7 bg-white rounded-2xl border-slate-200 text-lg shadow-sm focus:ring-2 focus:ring-[#166534] transition-all"
                placeholder="Search gear, brands, or categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button 
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <AnimatePresence mode='popLayout'>
                {filteredPosts.map((post) => (
                  <motion.article 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={post.slug} 
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-2xl transition-all duration-500"
                  >
                    <Link to={`/blog/${post.slug}`}>
                      <div className="aspect-[16/10] relative overflow-hidden bg-slate-200">
                        <img 
                          src={post.heroImage} 
                          alt={post.title} 
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute top-5 right-5">
                          <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black text-slate-900 shadow-xl border border-slate-100">
                            {post.category}
                          </span>
                        </div>
                      </div>
                    </Link>
                    <div className="p-8">
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(post.pubDate), 'MMM d, yyyy')}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold mb-4 line-clamp-2 leading-tight group-hover:text-[#166534] transition-colors font-display tracking-tight">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="text-slate-600 text-sm line-clamp-3 mb-8 leading-relaxed opacity-80">
                        {post.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 3).map(tag => (
                          <Link key={tag} to={`/tags/${tag}`} className="flex items-center gap-1 text-[10px] font-bold bg-slate-50 text-slate-500 px-3 py-1.5 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-all uppercase tracking-tight">
                            <Tag className="h-3 w-3" />
                            {tag}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
            {filteredPosts.length === 0 && (
              <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Filter className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2 font-display">No results found</h3>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">We couldn't find any reviews matching "{search}". Try searching for categories like "Camping" or "Footwear".</p>
                <Button 
                  onClick={() => setSearch("")} 
                  className="bg-[#166534] hover:bg-[#114b27] text-white px-8 h-12 font-bold rounded-xl"
                >
                  Reset All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}