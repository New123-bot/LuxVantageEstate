import { motion } from 'motion/react';
import { Mail, Github, Twitter, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-muted pt-24 pb-12 px-6 md:px-12 relative overflow-hidden transition-colors">
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter">
              LUX<span className="text-cyan-400">.</span>
            </Link>
            <p className="opacity-40 max-w-xs leading-relaxed text-xs font-bold uppercase tracking-widest">
              Defining the future of luxury living through intelligent architecture and immersive property experiences.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-muted glass flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 flex items-center gap-2">
               Platform <ArrowUpRight size={14} className="text-accent" />
            </h4>
            <ul className="space-y-4 opacity-60">
              <li><Link to="/discover" className="hover:text-accent transition-colors">Marketplace</Link></li>
              <li><Link to="/investment" className="hover:text-accent transition-colors">Investments</Link></li>
              <li><Link to="/metaverse" className="hover:text-accent transition-colors">Virtual Tours</Link></li>
              <li><Link to="/intelligence" className="hover:text-accent transition-colors">AI Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Support</h4>
            <ul className="space-y-4 opacity-60">
              <li><Link to="#" className="hover:text-accent transition-colors">Concierge</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Intelligence Signup</h4>
            <p className="opacity-60 mb-6 text-sm">Get exclusive market reports and off-plan assets directly.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full glass rounded-full py-3 px-6 focus:outline-none focus:border-accent transition-all pl-12"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" size={18} />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-primary dark:bg-white text-white dark:text-black border border-muted px-4 rounded-full text-xs font-bold hover:bg-accent dark:hover:bg-accent transition-colors">
                SIGN UP
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-muted text-[10px] opacity-40 tracking-widest uppercase font-bold">
          <p>© {currentYear} LUXVANTAGE TECHNOLOGIES PVT LTD.</p>
          <div className="flex gap-8">
            <span>DESIGNED BY AI STUDIO</span>
            <span>POWERED BY ANTIGRAVITY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
