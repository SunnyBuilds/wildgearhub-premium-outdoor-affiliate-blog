import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Tag as TagIcon, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog-posts';
import { SEO } from '@/components/SEO';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { format } from 'date-fns';
export function TagPage() {
  const { tag } = useParams<{ tag: string }>();
  const posts = BLOG_POSTS.filter(p => p.tags.includes(tag || ""));
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <SEO title={`Gear Tag: ${tag}`} description={`Reviews and guides tagged with ${tag}.`} />
      <Navbar />
      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-sm text-slate-500 hover:text-[#166534] mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" /> All Reviews
          </Link>
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-[#166534] text-white p-2 rounded-lg">
              <TagIcon className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Tag: {tag}</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.slug} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 group">
                <Link to={`/blog/${post.slug}`}>
                  <div className="aspect-video relative overflow-hidden">
                    <img src={post.heroImage} alt={post.title} className="object-cover w-full h-full" />
                  </div>
                </Link>
                <div className="p-6">
                  <p className="text-[10px] font-bold text-[#166534] uppercase tracking-wider mb-2">{post.category}</p>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-[#166534] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-500 text-xs mb-4">{format(new Date(post.pubDate), 'MMMM d, yyyy')}</p>
                  <p className="text-slate-600 text-sm line-clamp-2">{post.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}