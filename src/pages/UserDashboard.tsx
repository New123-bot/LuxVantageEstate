import { motion } from 'motion/react';
import { 
  BarChart3, Heart, Bell, MessageSquare, Settings, User, 
  Search, ArrowUpRight, Clock, MapPin, Wallet, Zap, 
  TrendingUp, Star, Filter, SlidersHorizontal
} from 'lucide-react';
import { properties } from '@/src/data/mock';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { label: 'PORTFOLIO VALUE', value: '$45.2M', trend: '+8.4%', icon: Wallet },
    { label: 'SAVED ASSETS', value: '12', trend: null, icon: Heart },
    { label: 'MARKET ALERTS', value: '3 Active', trend: null, icon: Bell },
    { label: 'INVESTMENT IQ', value: '94/100', trend: '+2pts', icon: Zap },
  ];

  const sidebarItems = [
    { name: 'Overview', icon: BarChart3 },
    { name: 'Wishlist', icon: Heart },
    { name: 'Communications', icon: MessageSquare },
    { name: 'Recommendations', icon: Star },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary flex flex-col lg:flex-row transition-colors">
      
      {/* Sidebar - Desktop */}
      <aside className="w-full lg:w-72 border-r border-muted p-8 flex flex-col gap-12">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-purple-600 p-[1px]">
               <div className="w-full h-full rounded-2xl bg-primary flex items-center justify-center">
                  <User size={24} className="text-primary dark:text-white" />
               </div>
            </div>
            <div>
               <h3 className="font-bold">Caleb Draven</h3>
               <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">VIP Tier Platinum</p>
            </div>
         </div>

         <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={cn(
                  "w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold text-sm",
                  activeTab === item.name 
                    ? "bg-primary dark:bg-white text-white dark:text-black border border-muted shadow-lg" 
                    : "opacity-40 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5"
                )}
              >
                <item.icon size={20} />
                {item.name}
              </button>
            ))}
         </nav>

         <div className="mt-auto glass rounded-[2rem] p-6 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/20 blur-2xl -z-10" />
            <h4 className="text-sm font-bold">Vantage Concierge 24/7</h4>
            <p className="text-[10px] opacity-40 leading-relaxed uppercase tracking-wider">Need a private viewing in Zurich? Just ask Caleb AI.</p>
            <button className="w-full py-3 glass border border-muted rounded-xl text-[10px] font-bold tracking-[0.2em] uppercase hover:border-accent transition-all">
               OPEN CHAT
            </button>
         </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12 space-y-12 max-w-6xl mx-auto w-full">
         
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
               <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight">Vantage Dashboard</h1>
               <p className="opacity-40 mt-2">Welcome back. Your portfolio is outperforming the market by <span className="text-accent font-bold">2.4%</span>.</p>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
               <div className="relative flex-grow md:flex-grow-0 md:min-w-[300px]">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" />
                  <input placeholder="Search assets..." className="w-full glass border border-muted rounded-2xl py-3 pl-12 pr-6 outline-none focus:border-accent transition-all" />
               </div>
               <button className="p-3 glass rounded-2xl">
                  <SlidersHorizontal size={20} />
               </button>
            </div>
         </div>

         {/* Stats Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-[2rem] space-y-4 border border-muted transition-colors"
              >
                 <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl glass border border-muted flex items-center justify-center text-accent">
                       <stat.icon size={20} />
                    </div>
                    {stat.trend && (
                      <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-1 rounded-full">{stat.trend}</span>
                    )}
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{stat.label}</p>
                    <h3 className="text-3xl font-display font-bold">{stat.value}</h3>
                 </div>
              </motion.div>
            ))}
         </div>

         {/* Middle Section: Trends & Recommendations */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Recommendations Slider */}
            <div className="lg:col-span-2 glass rounded-[3rem] p-10 space-y-8 relative overflow-hidden dark:bg-gradient-to-br dark:from-zinc-900 dark:to-black">
               <div className="flex justify-between items-center">
                  <div className="space-y-1">
                     <h3 className="text-2xl font-display font-bold">AI Recommendations</h3>
                     <p className="text-xs opacity-40 font-medium">Assets matching your liquidity profile and risk appetite.</p>
                  </div>
                  <button className="text-accent text-[10px] font-bold tracking-widest border-b border-accent/30 pb-1">VIEW ALL</button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {properties.slice(0, 2).map((p) => (
                    <div key={p.id} className="group glass border border-muted rounded-3xl p-4 flex flex-col gap-4 hover:border-accent/40 transition-all cursor-pointer">
                       <div className="aspect-video rounded-2xl overflow-hidden relative">
                          <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
                          <div className="absolute top-2 right-2 glass backdrop-blur-md px-3 py-1 rounded-xl text-[10px] border border-muted font-bold uppercase tracking-tighter">98% Fit Score</div>
                       </div>
                       <div className="px-2 pb-2">
                          <h4 className="font-bold truncate">{p.title}</h4>
                          <div className="flex justify-between items-center mt-2">
                             <p className="text-accent font-bold text-sm">{p.price}</p>
                             <ArrowUpRight size={16} className="opacity-40 group-hover:text-accent group-hover:opacity-100 transition-all" />
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Market Trend Card */}
            <div className="glass rounded-[3rem] p-10 flex flex-col justify-between space-y-8 border-muted">
               <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                     <TrendingUp size={20} className="text-accent" /> Market Velocity
                  </h3>
                  <div className="space-y-4">
                     {[
                       { district: 'Neo-Tokyo', shift: '+14.2%', color: 'text-accent' },
                       { district: 'Beverly Hills', shift: '-2.1%', color: 'text-red-400' },
                       { district: 'Skyline Ridge', shift: '+8.7%', color: 'text-accent' },
                     ].map((item, i) => (
                       <div key={i} className="flex justify-between items-center glass p-4 rounded-2xl border border-muted">
                          <span className="text-sm font-medium">{item.district}</span>
                          <span className={cn("text-xs font-bold", item.color)}>{item.shift}</span>
                       </div>
                     ))}
                  </div>
               </div>
               <div className="pt-6 border-t border-muted">
                  <button className="w-full py-4 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-2xl font-bold text-sm hover:bg-accent dark:hover:bg-accent dark:hover:text-black transition-all uppercase tracking-widest">
                     GENERATE REPORT
                  </button>
               </div>
            </div>
         </div>

         {/* Saved/Recent Transactions */}
         <div className="space-y-8">
            <div className="flex justify-between items-center px-4">
               <h3 className="text-2xl font-bold">Transaction History / Bids</h3>
               <div className="flex items-center gap-4 text-xs font-bold opacity-40 uppercase tracking-widest">
                  <span>SORT BY: RECENT</span>
                  <Filter size={14} />
               </div>
            </div>
            
            <div className="space-y-4">
               {[
                 { asset: 'The Obsidian Pavilion', date: 'May 14, 2026', type: 'Viewing Scheduled', status: 'Confirmed', price: '$12.5M' },
                 { asset: 'Aura Heights', date: 'May 08, 2026', type: 'Offer Sent', status: 'Pending Review', price: '$8.2M' },
                 { asset: 'Lumiere Penthouse', date: 'Apr 22, 2026', type: 'Sold Asset', status: 'Completed', price: '$4.1M' },
               ].map((tx, i) => (
                 <div key={i} className="glass p-6 md:px-10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6 border-muted hover:bg-black/5 dark:hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-6 w-full md:w-auto">
                       <div className="w-12 h-12 rounded-2xl glass border border-muted flex items-center justify-center opacity-40 group-hover:text-accent group-hover:opacity-100 group-hover:bg-accent/10 transition-all">
                          <Clock size={20} />
                       </div>
                       <div>
                          <h4 className="font-bold text-lg">{tx.asset}</h4>
                          <p className="text-xs opacity-40 font-medium">{tx.date}</p>
                       </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-12 w-full md:w-auto justify-between md:justify-end">
                       <div className="text-right">
                          <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest">Type</p>
                          <p className="text-sm font-medium">{tx.type}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest">Amount</p>
                          <p className="text-sm font-bold text-accent">{tx.price}</p>
                       </div>
                       <div className="text-right min-w-[120px]">
                          <span className={cn(
                            "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase border",
                            tx.status === 'Completed' ? "bg-green-500/10 text-green-500 border-green-500/50" :
                            tx.status === 'Pending Review' ? "bg-amber-500/10 text-amber-500 border-amber-500/50" : "bg-accent/10 text-accent border-accent/50"
                          )}>
                             {tx.status}
                          </span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </main>
   </div>
  );
}
