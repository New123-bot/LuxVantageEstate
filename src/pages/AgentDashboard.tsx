import { motion } from 'motion/react';
import { 
  BarChart3, Users, LayoutDashboard, MessageSquare, 
  Settings, Plus, Search, Filter, TrendingUp,
  Briefcase, MousePointer2, Clock, CheckCircle2,
  DollarSign, ArrowUp, ArrowDown, Building2
} from 'lucide-react';
import { useState } from 'react';
import { properties } from '@/src/data/mock';
import { cn } from '@/src/lib/utils';

export default function AgentDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { label: 'TOTAL COMMISSION', value: '$840K', trend: '+12%', icon: DollarSign },
    { label: 'ACTIVE LISTINGS', value: '24', trend: '+2', icon: Building2 },
    { label: 'NEW LEADS', value: '142', trend: '+15%', icon: Users },
    { label: 'AVG CLOSING TIME', value: '18 Days', trend: '-2 Days', icon: Clock },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary flex flex-col lg:flex-row transition-colors">
      <aside className="w-full lg:w-72 border-r border-muted p-8 flex flex-col gap-12">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-2xl bg-accent p-[1px]">
              <div className="w-full h-full rounded-2xl glass border border-muted flex items-center justify-center">
                 <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover rounded-2xl opacity-80" />
              </div>
           </div>
           <div>
              <h3 className="font-bold">Eara Vance</h3>
              <p className="text-[10px] text-accent uppercase tracking-widest font-bold">EXECUTIVE AGENT</p>
           </div>
        </div>

        <nav className="space-y-2">
           {[
             { name: 'Overview', icon: LayoutDashboard },
             { name: 'My Listings', icon: Building2 },
             { name: 'Lead CRM', icon: Users },
             { name: 'Analytics', icon: BarChart3 },
             { name: 'Messages', icon: MessageSquare },
             { name: 'Settings', icon: Settings },
           ].map((item) => (
             <button
               key={item.name}
               onClick={() => setActiveTab(item.name)}
               className={cn(
                 "w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm",
                 activeTab === item.name 
                   ? "bg-accent text-black shadow-[0_0_20px_rgba(0,245,255,0.1)]" 
                   : "opacity-40 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5"
               )}
             >
               <item.icon size={20} />
               {item.name}
             </button>
           ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
           <button className="flex items-center justify-center gap-2 w-full py-4 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-accent dark:hover:bg-accent dark:hover:text-black transition-all">
              <Plus size={18} /> NEW PROPERTY
           </button>
        </div>
      </aside>

      <main className="flex-grow p-6 md:p-12 space-y-12 max-w-7xl mx-auto w-full">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-1">
               <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight">Agent Nexus</h1>
               <div className="flex items-center gap-2 opacity-40 text-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500" /> 
                  Platform Online • <span className="font-bold text-accent">14 NEW LEADS</span> received in the last hour
               </div>
            </div>
            <div className="flex items-center gap-4">
               <button className="glass border border-muted px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest">Q2 PERFORMANCE</button>
               <div className="w-12 h-12 rounded-xl glass border border-muted flex items-center justify-center relative">
                  <Clock size={20} className="opacity-40" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-primary" />
               </div>
            </div>
         </div>

         {/* Stats */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.1 }}
                 className="glass p-8 rounded-[2.5rem] flex flex-col gap-4 border border-muted hover:border-accent/30 transition-all"
               >
                  <div className="flex justify-between items-start">
                     <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                        <stat.icon size={24} />
                     </div>
                     <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full", i % 2 === 0 ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500")}>
                        {i % 2 === 0 ? <ArrowUp size={10} className="inline mr-1" /> : <ArrowDown size={10} className="inline mr-1" />}
                        {stat.trend}
                     </span>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold opacity-40 uppercase tracking-[0.2em]">{stat.label}</p>
                     <h3 className="text-4xl font-display font-bold">{stat.value}</h3>
                  </div>
               </motion.div>
            ))}
         </div>

         {/* CRM & Activity Grid */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Leads List */}
            <div className="lg:col-span-2 glass rounded-[3rem] overflow-hidden flex flex-col border border-muted">
                <div className="p-10 flex justify-between items-center bg-black/5 dark:bg-white/5 border-b border-muted">
                   <h3 className="text-2xl font-bold flex items-center gap-3">
                      <Users size={24} className="text-accent" /> Hot Leads
                   </h3>
                   <div className="flex items-center gap-2 px-4 py-2 glass border border-muted rounded-xl">
                      <Search size={16} className="opacity-40" />
                      <input placeholder="Filter leads..." className="bg-transparent border-none outline-none text-xs w-32" />
                   </div>
                </div>
                <div className="p-6 space-y-4">
                   {[
                     { name: 'Elon Musk', intent: 'Mars Base Prototype', budget: '$500M', score: 98, status: 'New Lead' },
                     { name: 'Sarah Chen', intent: 'Luxury Penthouse', budget: '$15M', score: 92, status: 'Negotiation' },
                     { name: 'Michael Ross', intent: 'Corporate Campus', budget: '$85M', score: 85, status: 'Tour Scheduled' },
                     { name: 'Amara Diop', intent: 'Coastal Villa', budget: '$12M', score: 78, status: 'Follow-up' },
                   ].map((lead, i) => (
                     <div key={i} className="flex items-center justify-between p-6 rounded-3xl glass border border-muted hover:border-accent/40 transition-all group">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-full glass border border-muted flex items-center justify-center font-bold opacity-40 group-hover:text-accent group-hover:border-accent group-hover:opacity-100 transition-all">
                              {lead.name.split(' ').map(n=>n[0]).join('')}
                           </div>
                           <div>
                              <h4 className="font-bold">{lead.name}</h4>
                              <p className="text-xs opacity-40">{lead.intent}</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-12">
                           <div className="text-right hidden sm:block">
                              <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">Intent Score</p>
                              <div className="flex items-center gap-2">
                                 <div className="w-16 h-1.5 glass border border-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-accent" style={{ width: `${lead.score}%` }} />
                                 </div>
                                 <span className="text-xs font-bold text-accent">{lead.score}%</span>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">{lead.status}</p>
                              <p className="text-sm font-bold">{lead.budget}</p>
                           </div>
                           <button className="p-3 glass border border-muted rounded-xl group-hover:bg-accent group-hover:text-black transition-all">
                              <MousePointer2 size={18} />
                           </button>
                        </div>
                     </div>
                   ))}
                </div>
                <div className="mt-auto p-8 border-t border-muted flex justify-center">
                   <button className="opacity-40 font-bold text-xs uppercase tracking-widest hover:opacity-100 transition-all">LOAD MORE CRM DATA</button>
                </div>
            </div>

            {/* Performance Chart Sidebar */}
            <div className="glass rounded-[3rem] p-10 space-y-10 border border-muted flex flex-col">
               <h3 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp size={22} className="text-accent" /> Revenue Velocity
               </h3>
               
               <div className="flex-grow space-y-8 mt-4">
                  {[
                    { month: 'MAR', value: 85, color: 'glass' },
                    { month: 'APR', value: 95, color: 'bg-accent/30' },
                    { month: 'MAY', value: 120, color: 'bg-accent shadow-[0_0_20px_rgba(0,245,255,0.4)]' },
                  ].map((bar, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between items-end">
                          <span className="text-xs font-bold opacity-40">{bar.month}</span>
                          <span className="text-sm font-bold">${(bar.value * 10).toLocaleString()}K</span>
                       </div>
                       <div className="h-4 w-full glass border border-muted rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(bar.value / 120) * 100}%` }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className={cn("h-full rounded-full", bar.color)} 
                          />
                       </div>
                    </div>
                  ))}
               </div>

               <div className="bg-accent/10 rounded-3xl p-6 border border-accent/20 space-y-4">
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-accent text-black rounded-2xl shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                        <CheckCircle2 size={24} />
                     </div>
                     <div>
                        <h4 className="text-sm font-bold">Goal Reach</h4>
                        <p className="text-[10px] text-accent font-bold uppercase tracking-widest">Q2 TARGET: 104%</p>
                     </div>
                  </div>
                  <p className="text-xs opacity-60 font-medium">You are currently the #1 performing agent in the Neo-Tokyo district.</p>
               </div>
            </div>
         </div>
      </main>
    </div>
  );
}
