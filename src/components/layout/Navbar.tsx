import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Mountain, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Gear Archive', path: '/blog' },
  { name: 'About Our Mission', path: '/about' },
];
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();
  const isPostPage = pathname.startsWith('/blog/');
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsScrolled(scrolled > 20);
      if (isPostPage) {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const totalDocScrollLength = docHeight - winHeight;
        const scrollPosition = window.scrollY;
        if (totalDocScrollLength > 0) {
          const progress = scrollPosition / totalDocScrollLength;
          setScrollProgress(Math.min(1, Math.max(0, progress)));
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPostPage]);
  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-b" : "bg-background border-b-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-900 group">
          <Mountain className="h-6 w-6 text-[#166534] transition-transform group-hover:-rotate-12" />
          <span className="font-display">WildGearHub</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  "text-sm font-semibold transition-colors hover:text-[#166534] py-1 border-b-2",
                  isActive ? "text-[#166534] border-[#166534]" : "text-muted-foreground border-transparent"
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-slate-100">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="text-left mb-10 font-display text-2xl border-b pb-4">Navigation</SheetTitle>
              <nav className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        "text-lg font-bold py-4 px-4 rounded-xl transition-colors",
                        isActive ? "bg-[#166534]/10 text-[#166534]" : "text-slate-600 hover:bg-slate-50"
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {isPostPage && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
          <motion.div
            className="h-full bg-[#F97316] origin-left"
            style={{ scaleX: scrollProgress }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
          />
        </div>
      )}
    </header>
  );
}