import { motion } from 'motion/react';
import { 
  ShieldAlert, Users, Database, Globe2, 
  Settings, Terminal, Activity, Server,
  Lock, Key, BarChart, PieChart, TrendingUp,
  Cpu, Zap, Bell, Command, Search, LayoutDashboard,
  Briefcase, User
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('System');

  const systemStats = [
    { label: 'SERVER LOAD', value: '14.2%', status: 'Healthy', icon: Server },
    { label: 'ACTIVE NODES', value: '1,240', status: 'Syncing', icon: Globe2 },
    { label: 'DATABASE OPS', value: '45.2K/s', status: 'Scale', icon: Database },
    { label: 'AI CORES', value: '256', status: 'Active', icon: Cpu },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary flex transition-colors">
      {/* Mini Sidebar */}
      <aside className="w-20 border-r border-muted flex flex-col items-center py-10 gap-10 hidden md:flex glass backdrop-blur-xl">
         <Link to="/admin" className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-black shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-110 transition-all">
            <Command size={24} />
         </Link>
         <nav className="flex-grow flex flex-col gap-8">
            {[
              { icon: LayoutDashboard, label: 'Control', path: '/admin' },
              { icon: Users, label: 'Users', path: '/admin' },
              { icon: Briefcase, label: 'Agent Hub', path: '/agent' },
              { icon: Activity, label: 'Telemetry', path: '/admin' },
              { icon: Settings, label: 'Global', path: '/admin' }
            ].map((item, i) => (
              <Link 
                key={i} 
                to={item.path}
                className="group relative p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 opacity-40 hover:opacity-100 hover:text-accent transition-all"
              >
                 <item.icon size={22} />
                 <span className="absolute left-full ml-4 px-3 py-1 bg-primary dark:bg-white text-primary dark:text-black border border-muted text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-50">
                    {item.label}
                 </span>
              </Link>
            ))}
         </nav>
         
         <div className="flex flex-col gap-6 mt-auto">
            <Link to="/dashboard" className="p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 opacity-40 hover:opacity-100 transition-all">
               <User size={22} />
            </Link>
            <button className="p-3 rounded-xl hover:bg-red-500/10 text-red-500 transition-all">
               <ShieldAlert size={22} />
            </button>
         </div>
      </aside>

      <main className="flex-grow p-6 md:p-12 space-y-12 max-w-7xl mx-auto w-full">
         <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-1">
               <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight">Admin Terminal</h1>
               <div className="flex items-center gap-4 text-xs font-mono opacity-40 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Zap size={14} className="text-accent" /> Latency: 4ms</span>
                  <span className="flex items-center gap-1.5"><ShieldAlert size={14} className="text-green-500" /> Security: Optimal</span>
               </div>
            </div>
            <div className="flex items-center gap-3">
               <div className="hidden lg:flex items-center gap-2 glass border border-muted px-4 py-2 rounded-xl text-xs font-mono">
                  <Terminal size={14} className="text-accent" />
                  root@luxvantage # _
               </div>
               <button className="p-3 glass border border-muted rounded-xl relative">
                  <Bell size={20} />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full animate-ping shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
               </button>
               <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent to-blue-500 p-[1px]">
                  <div className="w-full h-full rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm">ADM</div>
               </div>
            </div>
         </div>

         {/* System Health */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[2rem] space-y-4 border border-muted transition-colors"
              >
                 <div className="flex justify-between">
                    <div className="p-3 glass rounded-2xl text-accent border border-accent/20">
                       <stat.icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">{stat.status}</span>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-bold opacity-40 uppercase tracking-[0.2em]">{stat.label}</p>
                    <h3 className="text-4xl font-display font-bold font-mono tracking-tighter">{stat.value}</h3>
                 </div>
                 <div className="h-1 w-full glass rounded-full overflow-hidden">
                    <div className="h-full bg-accent animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: '65%' }} />
                 </div>
              </motion.div>
            ))}
         </div>

         {/* Enterprise Controls Area */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Real-time Infrastructure Monitoring */}
            <div className="glass rounded-[3rem] p-10 border border-muted space-y-8 flex flex-col">
               <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold flex items-center gap-3">
                     <Activity size={24} className="text-accent" /> System Velocity
                  </h3>
                  <select className="bg-transparent text-xs font-bold border-none outline-none opacity-40">
                     <option>LAST HOUR</option>
                     <option>LAST 24 HOURS</option>
                  </select>
               </div>
               
               <div className="flex-grow flex items-end gap-2 h-48">
                  {[40, 60, 45, 90, 65, 80, 50, 40, 70, 100, 80, 60, 45, 90, 100, 70].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      className={cn("w-full rounded-t-lg transition-all", h === 100 ? "bg-accent shadow-[0_0_20px_rgba(0,245,255,0.4)]" : "glass border border-muted")} 
                    />
                  ))}
               </div>

               <div className="grid grid-cols-3 gap-6 pt-4">
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">HTTP Traffic</p>
                     <p className="text-sm font-bold">14.2M Requests</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Uptime</p>
                     <p className="text-sm font-bold text-green-500">99.9999%</p>
                  </div>
                  <div className="space-y-1 text-right">
                     <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Avg Response</p>
                     <p className="text-sm font-bold">18ms</p>
                  </div>
               </div>
            </div>

            {/* User & Access Management */}
            <div className="glass rounded-[3rem] p-10 border border-muted space-y-8">
               <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold flex items-center gap-3">
                     <Users size={24} className="text-accent" /> User Permissions
                  </h3>
                  <button className="text-xs font-bold opacity-40 border border-muted px-4 py-2 rounded-xl hover:opacity-100 transition-all">AUDIT LOGS</button>
               </div>

               <div className="space-y-4">
                  {[
                    { user: 'Eara Vance', role: 'Executive Agent', district: 'Neo-Tokyo', access: 'Elevated' },
                    { user: 'Caleb Draven', role: 'Premium Buyer', district: 'Global', access: 'Tier 1' },
                    { user: 'System Bot', role: 'Service Layer', district: 'Infras', access: 'Full Root' },
                    { user: 'Sophia Laurent', role: 'Global Advisor', district: 'Europe', access: 'Verified' },
                  ].map((user, i) => (
                    <div key={i} className="flex items-center justify-between p-5 rounded-2xl glass border border-muted hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full glass border border-muted flex items-center justify-center font-bold text-accent text-xs">
                             {user.user[0]}
                          </div>
                          <div>
                             <h4 className="text-sm font-bold">{user.user}</h4>
                             <p className="text-[10px] opacity-40">{user.role} • {user.district}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-6">
                          <span className="text-[10px] font-bold opacity-40 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">{user.access}</span>
                          <button className="p-2 glass border border-muted rounded-lg hover:text-accent transition-colors">
                             <Key size={14} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Bottom Logs Section */}
         <div className="glass rounded-[2rem] p-8 space-y-6 border border-muted glass font-mono text-[10px] leading-relaxed">
            <div className="flex justify-between items-center border-b border-muted pb-4">
               <h4 className="flex items-center gap-2 opacity-40"><Terminal size={14} /> LIVE ACCESS LOGS</h4>
               <span className="text-accent animate-pulse">STREAMING DATA...</span>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar opacity-70">
               <p><span className="opacity-40">[2026-05-19 14:55:22]</span> <span className="text-accent">AUTH_SUCCESS:</span> User 'Eara Vance' initiated district override 'Neo-Tokyo'.</p>
               <p><span className="opacity-40">[2026-05-19 14:55:24]</span> <span className="text-green-500">DB_COMMIT:</span> Asset 'The Obsidian Pavilion' status updated to 'Under Negotiation'.</p>
               <p><span className="opacity-40">[2026-05-19 14:55:26]</span> <span className="text-yellow-500">SEC_AUDIT:</span> Large liquidity movement detected from wallet '0x452...f2ea'. Validation passing.</p>
               <p><span className="opacity-40">[2026-05-19 14:55:28]</span> <span className="text-accent">INFRA_SCAL:</span> Cluster 'SEA-01' capacity expanded to 120% due to demand surge.</p>
               <p><span className="opacity-40">[2026-05-19 14:55:30]</span> <span className="text-blue-500">AI_SYNC:</span> Neural model V4.2 deployed to global recommendation layer.</p>
            </div>
         </div>
      </main>
    </div>
  );
}
