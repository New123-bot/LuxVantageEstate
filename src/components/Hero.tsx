import { motion, useScroll, useTransform } from 'motion/react';
import { Search, MapPin, Building2, Wind } from 'lucide-react';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col pt-32 px-12 overflow-hidden">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Decorative Coordinates */}
      <div className="absolute bottom-1/2 left-4 -translate-y-1/2 flex flex-col gap-8 opacity-20 pointer-events-none z-10 hidden xl:flex">
        <div className="text-[10px] font-mono [writing-mode:vertical-rl] tracking-[0.5em] text-white">LAT: 35.6762° N</div>
        <div className="w-[1px] h-20 bg-white"></div>
        <div className="text-[10px] font-mono [writing-mode:vertical-rl] tracking-[0.5em] text-white">LNG: 139.6503° E</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 h-full z-10 gap-12">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            style={{ opacity }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cyan-400">A.I. Predictive Selection 2026</span>
            </div>
            
            <h1 className="text-7xl md:text-[120px] font-sans font-black leading-[0.85] tracking-tighter">
              LIVING<br/>
              <span className="text-stroke">IN THE</span><br/>
              BEYOND
            </h1>

            <p className="max-w-md text-white/50 text-xl leading-relaxed font-light">
              Curating the world's most exceptional architectural wonders through generative intelligence and cinematic visual curation.
            </p>
          </motion.div>

          {/* Search Interface */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="w-full max-w-lg glass p-2 rounded-2xl flex items-center gap-4 relative neo-blur"
          >
            <div className="flex-1 pl-4">
              <label className="block text-[9px] uppercase tracking-widest opacity-40 mb-1">Coordinate / Zone</label>
              <input type="text" placeholder="NEO-TOKYO, DISTRICT 4" className="bg-transparent border-none outline-none text-current placeholder:opacity-20 w-full text-sm font-bold" />
            </div>
            <div className="h-10 w-[1px] border-l border-muted hidden sm:block"></div>
            <div className="flex-1 hidden sm:block">
              <label className="block text-[9px] uppercase tracking-widest opacity-40 mb-1">Budget Range</label>
              <select className="bg-transparent border-none outline-none text-current w-full text-xs font-bold appearance-none">
                <option value="" className="bg-primary">10M - 50M</option>
                <option value="" className="bg-primary">50M - 100M</option>
              </select>
            </div>
            <button className="h-14 w-14 bg-cyan-400 rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform shrink-0">
               <Search size={22} />
            </button>
          </motion.div>
        </div>

        {/* Right Visual Composition */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full aspect-[4/5] bg-secondary rounded-[60px] overflow-hidden shadow-2xl border border-muted group"
          >
            <motion.img 
              style={{ y: y1 }}
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover scale-110 opacity-60 mix-blend-overlay group-hover:scale-125 transition-transform duration-1000"
            />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
            
            {/* Themed Overlay Card */}
            <div className="absolute bottom-8 left-8 right-8 p-6 glass backdrop-blur-xl rounded-3xl">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-1 block">Featured Asset</span>
                  <h3 className="text-2xl font-bold">The Obsidian Pavilion</h3>
                  <p className="opacity-40 text-xs">Neo-Tokyo / 8,500 SQFT</p>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] opacity-40 uppercase tracking-tighter">Asking Price</span>
                  <span className="text-xl font-bold">$12.5M</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floaters */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -top-4 -right-12 w-48 p-4 glass backdrop-blur-2xl rounded-2xl shadow-2xl rotate-6"
          >
            <span className="text-[9px] uppercase tracking-widest text-cyan-400 block mb-2 font-bold">Market Pulse</span>
            <div className="flex items-end gap-1 mb-2">
              <div className="w-1.5 h-6 bg-cyan-400/20 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-10 bg-cyan-400/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-8 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              <div className="w-1.5 h-12 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.6s]"></div>
            </div>
            <p className="text-[10px] font-bold opacity-80">+14.2% Yield Expectancy</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute -bottom-2 -left-12 w-56 p-5 glass dark:bg-black/60 backdrop-blur-2xl rounded-3xl shadow-2xl -rotate-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center">
                 <Wind size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[9px] opacity-40 uppercase tracking-widest font-bold">Immersive VR</p>
                <p className="text-[10px] font-bold">Digital Twin Ready</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
