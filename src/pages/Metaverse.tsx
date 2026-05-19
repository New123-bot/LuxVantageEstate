import { motion } from 'motion/react';
import { Wind, Box, Maximize, Cpu, Scan, Globe, ArrowUpRight, Search } from 'lucide-react';

export default function Metaverse() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen relative overflow-hidden transition-colors">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
         <img 
           src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2500" 
           className="w-full h-full object-cover opacity-20 grayscale brightness-50"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-primary/60 to-primary" />
      </div>

      <div className="max-w-7xl mx-auto space-y-32 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center space-y-8">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-cyan-500/20 glass backdrop-blur-xl"
           >
              <Scan size={16} className="text-cyan-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-400">Digital Twin Engine Live</span>
           </motion.div>
           <h1 className="text-7xl md:text-[140px] font-sans font-black leading-[0.8] tracking-tighter uppercase">
             IMMERSE <br /><span className="text-stroke">BEYOND</span>
           </h1>
           <p className="max-w-2xl mx-auto text-xl opacity-40 font-medium leading-relaxed">
             Step into hyper-realistic 1:1 digital replicas of global luxury assets. Experience every photon, texture, and spatial dimension before physical arrival.
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <button className="px-10 py-5 bg-cyan-400 text-black rounded-full font-black text-sm tracking-widest uppercase hover:scale-105 hover:bg-primary dark:hover:bg-white hover:text-white dark:hover:text-black transition-all shadow-[0_0_40px_rgba(34,211,238,0.3)]">
                 LAUNCH 8K VR TOUR
              </button>
              <button className="px-10 py-5 glass border border-muted rounded-full font-black text-sm tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/10 transition-all">
                 BROWSE DIMENSIONS
              </button>
           </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
           {[
             { title: 'Neural Texturing', icon: Wind, desc: 'AI-generated surface realism down to the micron.' },
             { title: 'Spatial Audio', icon: Box, desc: 'Acoustically accurate environments for true immersion.' },
             { title: 'Dynamic Lighting', icon: Cpu, desc: 'Real-time global sun positions mirrored Digitally.' },
             { title: 'Multi-User Sync', icon: Globe, desc: 'Tour assets with partners globally in real-time.' },
           ].map((feat, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-[2rem] border border-muted space-y-4 group hover:bg-cyan-400/5 transition-all"
             >
                <feat.icon className="text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                <h4 className="text-lg font-bold font-display">{feat.title}</h4>
                <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest leading-relaxed">{feat.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* Immersive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="relative group">
              <div className="absolute inset-0 bg-cyan-400/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative aspect-video rounded-[3rem] overflow-hidden glass border border-muted">
                 <img 
                   src="https://images.unsplash.com/photo-1600607687940-4e5a994270b2?auto=format&fit=crop&q=80&w=2000" 
                   className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-[20s] linear"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur-3xl border border-muted flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                       <Maximize size={32} />
                    </button>
                 </div>
              </div>
           </div>
           
           <div className="space-y-8">
              <h3 className="text-4xl md:text-6xl font-sans font-black tracking-tight">THE TWIN <br /><span className="text-stroke">ADVANTAGE</span></h3>
              <p className="text-lg opacity-50 leading-relaxed font-light">
                 Our digital twins are not just models—they are data-rich spatial entities. Overlay renovation concepts, simulate different weather conditions, or verify line-of-sight privacy before the concrete is even poured.
              </p>
              <ul className="space-y-4">
                 {[
                   'BIM Integrated geometry',
                   'IoT connected sensory data',
                   'Interactive spatial measurements',
                   'Blockchain-verified ownership of the digital twin'
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-cyan-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {item}
                   </li>
                 ))}
              </ul>
              <button className="flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase border-b border-muted pb-2 hover:border-accent transition-all">
                 Request Digital Twin <ArrowUpRight size={18} />
              </button>
           </div>
        </div>

      </div>

      {/* Decorative Overlays */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-8 opacity-10 pointer-events-none z-10 hidden xl:flex">
        <div className="text-[10px] font-mono [writing-mode:vertical-rl] tracking-[0.5em]">REVEALING THE INVISIBLE</div>
        <div className="w-[1px] h-20 bg-muted"></div>
        <div className="text-[10px] font-mono [writing-mode:vertical-rl] tracking-[0.5em]">010101 101010</div>
      </div>
    </div>
  );
}
