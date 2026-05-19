import { motion, AnimatePresence } from 'motion/react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, Heart, Bell, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '@/src/context/ThemeContext';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Discover', href: '/discover' },
    { name: 'Investment', href: '/investment' },
    { name: 'Metaverse', href: '/metaverse' },
    { name: 'Intelligence', href: '/intelligence' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[calc(100%-2rem)] max-w-7xl",
      scrolled ? "top-4" : "top-8"
    )}>
      <div className="flex items-center justify-between px-8 py-4 glass border border-muted rounded-full shadow-lg">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
            <div className="w-3 h-3 bg-white rotate-45"></div>
          </div>
          <span className="text-xl font-display font-bold tracking-tight">LUX<span className="text-cyan-400">.</span></span>
        </Link>
 
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) => cn(
                "transition-all duration-300 relative py-1",
                isActive ? "text-accent opacity-100" : "opacity-60 hover:text-accent hover:opacity-100"
              )}
            >
              {({ isActive }) => (
                <>
                  {link.name.toUpperCase()}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <span className="uppercase tracking-widest text-[10px] bg-accent/10 px-3 py-1 rounded-full text-accent font-bold">Alpha Access</span>
        </div>
 
        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors hidden sm:block">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/signin" className="px-6 py-2 bg-primary dark:bg-white text-white dark:text-black rounded-full text-sm font-bold hover:bg-cyan-400 dark:hover:bg-cyan-400 transition-all border border-muted">
            SIGN IN
          </Link>
        </div>
 
        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 opacity-70"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
 
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass backdrop-blur-2xl p-6 flex flex-col gap-6 lg:hidden mt-4 rounded-3xl"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) => cn(
                  "text-xl font-display font-medium transition-colors",
                  isActive ? "text-accent" : "opacity-60"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-6 border-t border-muted flex items-center gap-6">
               <button onClick={toggleTheme} className="flex items-center gap-2">
                 {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                 <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
