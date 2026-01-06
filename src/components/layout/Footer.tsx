import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-white text-xl mb-6">
              <Mountain className="h-6 w-6 text-[#166534]" />
              WildGearHub
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Expert outdoor gear reviews and field tests to help you find the best equipment for your next adventure.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-[#F97316]">Home</Link></li>
              <li><Link to="/blog" className="hover:text-[#F97316]">Gear Archive</Link></li>
              <li><Link to="/about" className="hover:text-[#F97316]">Our Process</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Popular Tags</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/tags/Camping" className="hover:text-[#F97316]">Camping</Link></li>
              <li><Link to="/tags/Hiking" className="hover:text-[#F97316]">Hiking</Link></li>
              <li><Link to="/tags/Tents" className="hover:text-[#F97316]">Tents</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Stay Updated</h4>
            <p className="text-xs mb-4">Get our latest reviews delivered to your inbox.</p>
            <div className="flex gap-2">
              <Input className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" placeholder="Email" />
              <Button size="icon" className="bg-[#F97316] hover:bg-[#EA580C] shrink-0">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 WildGearHub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Affiliate Disclosure</a>
          </div>
        </div>
        <div className="mt-8 text-center text-[10px] text-slate-500 max-w-2xl mx-auto">
          WildGearHub is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
        </div>
      </div>
    </footer>
  );
}