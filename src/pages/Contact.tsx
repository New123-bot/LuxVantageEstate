import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Globe, MessageSquare, ShieldCheck, Terminal } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen relative overflow-hidden transition-colors">
      {/* Background elements */}
      <div className="absolute top-[15%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto space-y-24">
        {/* Header */}
        <div className="max-w-3xl space-y-8">
           <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-xl">
              <Terminal size={16} className="text-cyan-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-400">Communication Protocol Online</span>
           </div>
           <h1 className="text-6xl md:text-[100px] font-sans font-black leading-[0.85] tracking-tighter">
             INITIALIZE <br /><span className="text-stroke">CONTACT</span>
           </h1>
           <p className="text-lg opacity-40 leading-relaxed font-bold uppercase tracking-widest text-[10px] max-w-xl">
              Open a direct neural uplink to our executive concierge and architectural advisory nodes.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
           {/* Contact Form */}
           <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-8 md:p-16 rounded-[4rem] border-muted space-y-10"
              >
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40 ml-4">Identity Name</label>
                       <input type="text" placeholder="NEO CITIZEN" className="w-full glass border-muted rounded-2xl py-4 px-6 focus:border-accent outline-none text-xs font-bold tracking-widest uppercase transition-all" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40 ml-4">Email Uplink</label>
                       <input type="email" placeholder="IDENTITY@DOMAIN.NET" className="w-full glass border-muted rounded-2xl py-4 px-6 focus:border-accent outline-none text-xs font-bold tracking-widest uppercase transition-all" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40 ml-4">Asset Interest</label>
                    <select className="w-full glass border-muted rounded-2xl py-4 px-6 focus:border-accent outline-none text-xs font-bold tracking-widest uppercase transition-all appearance-none">
                       <option className="bg-primary">Penthouse Collection</option>
                       <option className="bg-primary">Subterranean Retreats</option>
                       <option className="bg-primary">Off-Plan Digital Twins</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40 ml-4">Encrypted Transmission</label>
                    <textarea rows={5} placeholder="DESCRIBE THE PARAMETERS OF YOUR ACQUISITION..." className="w-full glass border-muted rounded-2xl py-6 px-6 focus:border-accent outline-none text-xs font-bold tracking-widest uppercase transition-all resize-none"></textarea>
                 </div>

                 <button className="w-full py-6 bg-cyan-400 text-black rounded-2xl font-black text-sm tracking-[0.3em] uppercase hover:bg-white hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_40px_rgba(34,211,238,0.3)] flex items-center justify-center gap-3 group">
                    SEND TRANSMISSION <Send size={20} className="group-hover:translate-x-2 transition-transform" />
                 </button>
              </motion.div>
           </div>

           {/* Contact Sidebar Information */}
           <div className="lg:col-span-5 space-y-12">
              <div className="grid grid-cols-1 gap-8">
                 {[
                   { icon: Mail, label: 'Neural Mail', val: 'concierge@luxvantage.net', sub: 'Encrypted Endpoint' },
                   { icon: MessageSquare, label: 'Direct Uplink', val: '+1 (888) BEYOND-0', sub: 'Available 24/7' },
                   { icon: MapPin, label: 'Physical Node', val: 'Zone 7, Neo-Tokyo', sub: 'Appointment Required' },
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-6 group">
                      <div className="w-16 h-16 rounded-3xl glass border-muted flex items-center justify-center text-accent group-hover:scale-110 transition-transform shrink-0">
                         <item.icon size={24} />
                      </div>
                      <div className="space-y-1">
                         <p className="text-[9px] font-bold uppercase tracking-widest opacity-40">{item.label}</p>
                         <p className="text-lg font-bold">{item.val}</p>
                         <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-tighter">{item.sub}</p>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="glass p-10 rounded-[3rem] border-muted space-y-6 bg-gradient-to-br from-cyan-400/5 to-transparent">
                 <h4 className="text-xl font-bold font-display flex items-center gap-3">
                    <ShieldCheck className="text-cyan-400" /> Security Guarantee
                 </h4>
                 <p className="text-xs opacity-50 font-medium leading-relaxed uppercase tracking-wider">
                    All communications are processed through our proprietary quantum-resistant encryption layer. Your identity is legally protected under the Neo-Tokyo Privacy Accords.
                 </p>
                 <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Server Secure</span>
                 </div>
              </div>

              {/* Decorative Map/Globe Component Placeholder */}
              <div className="aspect-square glass rounded-[3rem] border-muted overflow-hidden relative">
                 <Globe className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-400/20 animate-pulse" size={400} />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
