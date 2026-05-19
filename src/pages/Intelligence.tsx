import { motion } from 'motion/react';
import { Cpu, Zap, Activity, Brain, ShieldAlert, BarChart3, Database, Globe } from 'lucide-react';

export default function Intelligence() {
  const signalData = [
    { label: 'Market Velocity', value: '88%', trend: '+4.2%' },
    { label: 'Demand Surge', value: 'High', trend: 'Global' },
    { label: 'Risk Factor', value: 'Low', trend: 'Verified' },
    { label: 'Alpha Score', value: '94.2', trend: 'Stable' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen relative overflow-hidden font-sans transition-colors">
      {/* Background Data Grid Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-400/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        
        {/* Header Section */}
        <div className="space-y-8 max-w-3xl">
           <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-cyan-500/20 glass backdrop-blur-xl">
              <Brain size={16} className="text-cyan-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-400">Neural Network Active</span>
           </div>
           <h1 className="text-6xl md:text-[100px] font-black leading-[0.85] tracking-tighter uppercase">
             PREDICTIVE <br /><span className="text-stroke">ALGORITHMS</span>
           </h1>
           <p className="text-lg opacity-40 leading-relaxed font-bold uppercase tracking-widest text-[10px] max-w-xl">
             Our proprietary Aether-Net engine processes 4.2 petabytes of global market sensory data daily to provide institutional-grade property scoring.
           </p>
        </div>

        {/* Real-time Signals */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
           {signalData.map((stat, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-[2rem] border-muted space-y-4"
             >
                <div className="flex justify-between items-center text-[10px] font-bold opacity-40 uppercase tracking-widest">
                   <span>{stat.label}</span>
                   <span className="text-cyan-400">{stat.trend}</span>
                </div>
                <h3 className="text-4xl font-black font-mono tracking-tighter">{stat.value}</h3>
                <div className="w-full h-1 glass rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: '80%' }}
                     transition={{ duration: 1.5, delay: 0.5 }}
                     className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                   />
                </div>
             </motion.div>
           ))}
        </div>

        {/* Central Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="space-y-12">
              <div className="space-y-6">
                 <h3 className="text-3xl font-bold flex items-center gap-4">
                    <Zap size={28} className="text-cyan-400" /> High-Density Insights
                 </h3>
                 <p className="text-lg opacity-50 leading-relaxed font-light">
                    Why guess when you can calculate? Our intelligence layer provides real-time heatmaps for Gentrification Velocity, Proximity Value Expansion, and Environmental Sustainability Scores.
                 </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 {[
                   { icon: Database, name: 'Data Harvesting', desc: 'Sourcing data from 12k+ nodes.' },
                   { icon: Globe, name: 'Geo-Spatial AI', desc: 'Predicting district movement.' },
                   { icon: Activity, name: 'Market Sentiment', desc: 'Parsing social & financial flows.' },
                   { icon: ShieldAlert, name: 'Risk Mitigation', desc: 'Automated threat detection.' },
                 ].map((item, i) => (
                   <div key={i} className="space-y-3">
                      <div className="w-10 h-10 rounded-xl glass border border-muted flex items-center justify-center text-cyan-400">
                         <item.icon size={20} />
                      </div>
                      <h4 className="font-bold text-sm tracking-tight">{item.name}</h4>
                      <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest leading-loose">{item.desc}</p>
                   </div>
                 ))}
              </div>
           </div>

           <div className="relative group">
              <div className="absolute inset-0 bg-cyan-400/10 blur-[150px] -z-10" />
              <div className="glass rounded-[3rem] p-4 border border-muted overflow-hidden">
                 <div className="aspect-[4/5] bg-black/5 dark:bg-zinc-900 rounded-[2.5rem] relative overflow-hidden">
                    {/* Simulated Abstract Data Viz */}
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-64 h-64 border border-cyan-400/20 rounded-full animate-[spin_10s_linear_infinite]" />
                       <div className="absolute w-48 h-48 border border-cyan-400/40 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                       <div className="absolute w-32 h-32 border border-cyan-400/60 rounded-full animate-[spin_5s_linear_infinite]" />
                       <Cpu size={48} className="text-cyan-400 animate-pulse" />
                    </div>
                    <div className="absolute bottom-8 left-8 right-8">
                       <div className="glass p-6 rounded-2xl border border-muted space-y-2">
                          <p className="text-[10px] font-mono text-cyan-400"># LUX_ANALysis_INIT</p>
                          <p className="text-xs font-mono opacity-60">Processing District_7_Flow...</p>
                          <p className="text-xs font-mono text-green-500">OPTIMAL YIELD DETECTED</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Intelligence Table */}
        <div className="glass p-12 lg:p-20 rounded-[4rem] border border-muted space-y-12">
            <div className="text-center space-y-4">
              <h3 className="text-4xl font-black tracking-tight">ACCESS THE FEED</h3>
              <p className="opacity-40 font-bold uppercase tracking-widest text-[10px]">Tier 1 intelligence access for serious acquisitions.</p>
            </div>
            <div className="max-w-md mx-auto space-y-4">
               <button className="w-full py-5 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-full font-black text-sm tracking-widest hover:bg-cyan-400 transition-all uppercase">
                  ACTIVATE API KEY
               </button>
               <button className="w-full py-5 glass border border-muted rounded-full font-black text-sm tracking-widest hover:bg-black/10 transition-all uppercase">
                  VIEW PUBLIC SAMPLES
               </button>
            </div>
        </div>

      </div>
    </div>
  );
}
