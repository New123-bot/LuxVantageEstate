import { motion } from 'motion/react';
import { TrendingUp, Globe2, ShieldCheck, Wallet, ArrowUpRight, BarChart3, PieChart, Activity } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Investment() {
  const assets = [
    { name: 'District 4 Tokenized', yield: '14.2%', liquidity: 'High', price: '$24.5M' },
    { name: 'Neo-Tokyo Commercial', yield: '11.8%', liquidity: 'Mid', price: '$12.2M' },
    { name: 'Skyline Ridge Residential', yield: '18.5%', liquidity: 'Emerging', price: '$8.4M' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen relative overflow-hidden transition-colors">
      {/* Background Decor */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cyan-400">Institutional Grade Assets</span>
            </div>
            <h1 className="text-6xl md:text-[100px] font-sans font-black leading-[0.85] tracking-tighter">
              ASSET <br /><span className="text-stroke">LIQUIDITY</span>
            </h1>
            <p className="max-w-md opacity-40 text-lg leading-relaxed font-bold uppercase tracking-widest text-[10px]">
              Access the world's most stable luxury markets through our verified neural investment index.
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-6">
             <div className="glass p-8 rounded-[2.5rem] border border-muted space-y-4 w-full max-w-sm">
                <div className="flex justify-between items-center text-[10px] font-bold opacity-40 tracking-[0.2em] uppercase">
                   <span>Global Yield Avg</span>
                   <span className="text-cyan-400">+12.4%</span>
                </div>
                <div className="flex items-end gap-1 h-12">
                   {[30, 50, 40, 70, 100, 80, 90].map((h, i) => (
                     <div key={i} className="flex-1 glass border border-muted rounded-full h-full relative overflow-hidden">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="absolute bottom-0 left-0 right-0 bg-cyan-400"
                        />
                     </div>
                   ))}
                </div>
                <p className="text-xs font-bold">Outperforming traditional markets by 4.2x</p>
             </div>
          </div>
        </div>

        {/* Investment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { label: 'Fractional Tokens', icon: Wallet, desc: 'Own 0.1% of a prime district asset with instant liquidity.' },
             { label: 'Neural Hedging', icon: ShieldCheck, desc: 'Automated volatility protection for long-term holders.' },
             { label: 'Global Sourcing', icon: Globe2, desc: 'Predictive identification of non-listed off-plan opportunities.' },
           ].map((card, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-10 rounded-[3rem] border border-muted space-y-6 hover:border-cyan-400/30 transition-all group"
             >
                <div className="w-14 h-14 rounded-2xl glass border border-muted flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                   <card.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold font-display">{card.label}</h3>
                <p className="text-sm opacity-40 leading-relaxed font-medium">{card.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* Assets Table/List */}
        <div className="space-y-12">
           <div className="flex justify-between items-center px-4">
              <h3 className="text-2xl font-bold font-display">Live Liquidity Pool</h3>
              <button className="text-[10px] font-bold text-accent border-b border-accent/30 pb-1">EXPORT DATA</button>
           </div>
           
           <div className="glass rounded-[3rem] overflow-hidden border border-muted">
              <div className="hidden lg:grid grid-cols-4 p-8 border-b border-muted text-[10px] font-bold uppercase tracking-widest opacity-40">
                 <span>Asset Protocol</span>
                 <span>Est. Yield</span>
                 <span>Liquidity Score</span>
                 <span className="text-right">Market Cap</span>
              </div>
              <div className="divide-y divide-muted/20">
                 {assets.map((asset, i) => (
                   <div key={i} className="grid grid-cols-1 lg:grid-cols-4 p-8 hover:bg-black/5 dark:hover:bg-white/5 transition-all items-center gap-4">
                      <div className="flex items-center gap-4">
                         <div className="w-8 h-8 rounded-full glass border border-accent/30 flex items-center justify-center text-accent text-[10px] font-bold">
                            {i + 1}
                         </div>
                         <span className="font-bold">{asset.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="text-xl font-bold text-accent">{asset.yield}</span>
                         <TrendingUp size={14} className="text-accent" />
                      </div>
                      <div>
                         <span className={cn(
                           "px-3 py-1 rounded-full text-[10px] font-bold uppercase border",
                           asset.liquidity === 'High' ? "bg-cyan-500/10 text-cyan-500 border-cyan-500/50" : "glass border-muted opacity-40"
                         )}>
                           {asset.liquidity}
                         </span>
                      </div>
                      <div className="flex items-center justify-end gap-6">
                         <span className="text-xl font-black">{asset.price}</span>
                         <button className="p-3 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-xl hover:bg-accent dark:hover:bg-accent dark:hover:text-black transition-all">
                            <ArrowUpRight size={18} />
                         </button>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Bottom CTA */}
        <div className="glass p-12 lg:p-24 rounded-[4rem] text-center space-y-8 relative overflow-hidden bg-primary border-muted transition-colors">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-400/5 blur-[100px] -z-10" />
           <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tighter">LIQUEFY YOUR <br /><span className="text-stroke">PORTFOLIO</span></h2>
           <p className="max-w-xl mx-auto opacity-50 font-medium">Join 4,200+ verified investors using the Aether protocol to bypass standard market delays.</p>
           <button className="px-12 py-5 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-full font-black text-sm tracking-[0.2em] uppercase hover:bg-cyan-400 dark:hover:bg-cyan-400 dark:hover:text-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              INITIALIZE INVESTOR PROTOCOL
           </button>
        </div>
      </div>
    </div>
  );
}
