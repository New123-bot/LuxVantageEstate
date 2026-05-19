import { motion } from 'motion/react';
import { Target, Eye, Globe, Zap, Users, Award, Shield, Briefcase } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: '2024', event: 'Neural Core Alpha Launch' },
    { year: '2025', event: 'Global 1:1 Digital Twin Integration' },
    { year: '2026', event: 'Institutional Grade Asset Liquefaction' },
    { year: '2027', event: 'Meta-Physical Property Governance' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen relative overflow-hidden transition-colors">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-400/10 border border-cyan-400/20 rounded-full">
              <Zap size={14} className="text-cyan-400" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cyan-400">The Neural Origin</span>
            </div>
            <h1 className="text-6xl md:text-[100px] font-sans font-black leading-[0.85] tracking-tighter">
              BEYOND <br /><span className="text-stroke">TRADITION</span>
            </h1>
            <p className="max-w-md text-lg opacity-60 leading-relaxed font-light">
              LuxVantage is not just a real estate platform. We are a frontier technology collective dedicated to the digital preservation and institutional trading of architectural wonders across the globe.
            </p>
            <div className="flex gap-4">
               <button className="px-8 py-4 bg-cyan-400 text-black rounded-2xl font-black text-xs tracking-widest uppercase hover:bg-white transition-all shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                  READ THE MANIFESTO
               </button>
            </div>
          </motion.div>
          <div className="relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
               animate={{ opacity: 1, scale: 1, rotate: 3 }}
               whileHover={{ rotate: 0 }}
               className="aspect-square glass rounded-[4rem] overflow-hidden transition-transform duration-700 p-4 border-muted"
             >
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                  className="w-full h-full object-cover rounded-[3rem] opacity-70"
                  alt="Future Office"
                />
             </motion.div>
             {/* Decorative floaters */}
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute -bottom-8 -left-8 glass p-6 rounded-3xl -rotate-6 hidden md:block"
             >
                <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">Total Assets Scanned</p>
                <p className="text-2xl font-black">1.2 PB+</p>
             </motion.div>
          </div>
        </div>

        {/* Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'The Mission', icon: Target, desc: 'To create a frictionless, transparent, and globally accessible marketplace for luxury real estate via neural intelligence layer.' },
             { title: 'The Vision', icon: Eye, desc: 'Merging physical reality with high-fidelity digital replicas (Digital Twins) to browse properties at the speed of thought.' },
             { title: 'The Philosophy', icon: Shield, desc: 'We Believe that architecture should be as liquid as any other institutional asset class while maintaining privacy.' },
           ].map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-12 rounded-[3.5rem] border-muted space-y-6 hover:bg-cyan-400/5 transition-colors group"
             >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                   <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold font-display">{item.title}</h3>
                <p className="text-sm opacity-50 leading-relaxed font-medium">{item.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* Milestones / Timeline */}
        <div className="glass p-12 lg:p-24 rounded-[4rem] border-muted grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-gradient-to-br from-indigo-600/5 to-transparent">
           <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tighter uppercase">Our <br /><span className="text-stroke">Trajectory</span></h2>
              <div className="space-y-8">
                 {milestones.map((m, i) => (
                   <div key={i} className="flex gap-6 items-start group">
                      <span className="text-xl font-black text-cyan-400 font-mono opacity-40 group-hover:opacity-100 transition-opacity">{m.year}</span>
                      <div className="flex-1 pt-1 space-y-2">
                         <p className="text-sm font-bold tracking-widest uppercase">{m.event}</p>
                         <div className="h-[1px] w-full bg-muted group-hover:bg-cyan-400/30 transition-colors" />
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="glass p-8 rounded-3xl text-center space-y-2 border-muted hover:border-cyan-400/30 transition-colors">
                 <Users className="mx-auto text-accent mb-2" size={32} />
                 <p className="text-2xl font-black">4.2k+</p>
                 <p className="text-[10px] font-bold uppercase opacity-40">Investors</p>
              </div>
              <div className="glass p-8 rounded-3xl text-center space-y-2 border-muted mt-8 hover:border-cyan-400/30 transition-colors">
                 <Award className="mx-auto text-accent mb-2" size={32} />
                 <p className="text-2xl font-black">12</p>
                 <p className="text-[10px] font-bold uppercase opacity-40">Global Awards</p>
              </div>
              <div className="glass p-8 rounded-3xl text-center space-y-2 border-muted -mt-4 hover:border-cyan-400/30 transition-colors">
                 <Globe className="mx-auto text-accent mb-2" size={32} />
                 <p className="text-2xl font-black">18</p>
                 <p className="text-[10px] font-bold uppercase opacity-40">Markets</p>
              </div>
              <div className="glass p-8 rounded-3xl text-center space-y-2 border-muted mt-4 hover:border-cyan-400/30 transition-colors">
                 <Briefcase className="mx-auto text-accent mb-2" size={32} />
                 <p className="text-2xl font-black">$4.8B</p>
                 <p className="text-[10px] font-bold uppercase opacity-40">AUM</p>
              </div>
           </div>
        </div>

        {/* Culture / Team Intro */}
        <div className="space-y-16">
            <div className="text-center space-y-4">
               <h2 className="text-3xl font-display font-medium uppercase tracking-[0.3em]">Architects of the Beyond</h2>
               <p className="text-xs opacity-40 font-bold uppercase tracking-widest max-w-lg mx-auto">Our collective consist of ex-architects, quantum physicists, and market algorithmic designers.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { id: 1, role: 'Chief Neural Architect', name: 'Dr. Sora Vance' },
                 { id: 2, role: 'Market Engine Lead', name: 'Kai Zen' },
                 { id: 3, role: 'Global Asset Curation', name: 'Elena Frost' },
                 { id: 4, role: 'Privacy Protocol Lead', name: 'Jaxon Reed' }
               ].map((member) => (
                 <div key={member.id} className="space-y-4 group">
                    <div className="aspect-[4/5] glass rounded-3xl overflow-hidden border-muted grayscale group-hover:grayscale-0 transition-all cursor-crosshair">
                       <img 
                         src={`https://images.unsplash.com/photo-${1500000000000 + member.id * 1000000}?auto=format&fit=crop&q=80&w=800`} 
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                         alt={member.name}
                       />
                    </div>
                    <div className="space-y-1 px-2">
                       <p className="font-bold uppercase tracking-widest text-xs">{member.name}</p>
                       <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-tighter">{member.role}</p>
                    </div>
                 </div>
               ))}
            </div>
        </div>

        {/* Closing CTA */}
        <div className="text-center py-24 glass rounded-[4rem] border-muted overflow-hidden relative">
           <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-indigo-500/10 -z-10" />
           <h2 className="text-4xl md:text-6xl font-display font-black mb-8 px-6">JOIN THE <br /><span className="text-stroke">EVOLUTION</span></h2>
           <p className="text-xs font-bold uppercase tracking-[0.4em] mb-12 opacity-40">Currently accepting institutional accreditation requests.</p>
           <button className="px-12 py-5 bg-white text-black dark:bg-primary dark:text-white border border-muted rounded-2xl font-black text-sm tracking-[0.4em] uppercase hover:bg-cyan-400 dark:hover:bg-cyan-400 dark:hover:text-black transition-all">
              Initialize Partner Uplink
           </button>
        </div>
      </div>
    </div>
  );
}
