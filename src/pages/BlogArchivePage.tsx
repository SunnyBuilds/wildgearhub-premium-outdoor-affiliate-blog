import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Tag } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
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
      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Gear Archive</h1>
            <p className="text-slate-600 max-w-2xl">
              Search our library of comprehensive reviews and field tests. We cover everything from ultralight backpacking gear to heavy-duty winter camping equipment.
            </p>
          </div>
          <div className="relative mb-12 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              className="pl-10 bg-white" 
              placeholder="Search by gear name, category, or tag..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.slug} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 group hover:shadow-md transition-shadow">
                  <Link to={`/blog/${post.slug}`}>
                    <div className="aspect-video relative overflow-hidden">
                      <img src={post.heroImage} alt={post.title} className="object-cover w-full h-full" />
                      <div className="absolute top-4 right-4">
                        <span className="bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-bold text-slate-900 shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(post.pubDate), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold mb-3 line-clamp-2 leading-snug group-hover:text-[#166534] transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-slate-600 text-sm line-clamp-3 mb-4 leading-relaxed">
                      {post.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map(tag => (
                        <Link key={tag} to={`/tags/${tag}`} className="flex items-center gap-1 text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded hover:bg-slate-200 transition-colors">
                          <Tag className="h-2 w-2" />
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed">
              <p className="text-slate-400">No gear reviews found matching your search.</p>
              <button onClick={() => setSearch("")} className="mt-4 text-[#166534] font-medium underline">Clear all filters</button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}