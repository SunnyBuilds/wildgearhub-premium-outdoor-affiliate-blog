import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain, MoveLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEO } from '@/components/SEO';
export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <SEO title="404 - Page Not Found" />
      <Mountain className="h-24 w-24 text-slate-200 mb-8" />
      <h1 className="text-8xl font-black text-slate-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-700 mb-6">You've reached the end of the trail.</h2>
      <p className="text-slate-500 max-w-md mb-12">
        The page you are looking for doesn't exist or has been moved to a new destination. Let's get you back on track.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="bg-[#166534] hover:bg-[#114b27]" asChild>
          <Link to="/"><MoveLeft className="mr-2 h-4 w-4" /> Back to Basecamp</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link to="/blog">Browse All Gear</Link>
        </Button>
      </div>
    </div>
  );
}