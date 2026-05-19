import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Chrome, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-6 relative overflow-hidden transition-colors">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 group mb-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rotate-45"></div>
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">LUX<span className="text-cyan-400">.</span></span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tighter uppercase">ACCESS <br /><span className="text-stroke">PROTOCOL</span></h1>
          <p className="opacity-40 text-xs font-bold uppercase tracking-[0.2em]">Verified identity required for encrypted access</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-10 rounded-[2.5rem] space-y-6"
        >
          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-cyan-400 transition-all text-xs font-bold tracking-widest uppercase"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="password" 
                placeholder="SECURITY KEY" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full glass rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-cyan-400 transition-all text-xs font-bold tracking-widest uppercase"
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="hidden" />
              <div className="w-4 h-4 rounded border border-muted glass flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                 <div className="w-2 h-2 bg-cyan-400 scale-0 group-hover:scale-100 transition-transform rounded-[1px]" />
              </div>
              <span className="text-[9px] font-bold opacity-40 uppercase tracking-widest">Remember Terminal</span>
            </label>
            <Link to="#" className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest hover:text-accent transition-colors">Forge-Key?</Link>
          </div>

          <button className="w-full py-5 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-2xl font-black text-sm tracking-[0.2em] uppercase hover:bg-cyan-400 dark:hover:bg-cyan-400 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(34,211,238,0.2)] flex items-center justify-center gap-2">
             INITIALIZE ACCESS <ArrowRight size={18} />
          </button>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-muted"></div>
            <span className="flex-shrink mx-4 text-[9px] font-bold opacity-20 uppercase tracking-widest">Alternative Ports</span>
            <div className="flex-grow border-t border-muted"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all border border-muted">
                <Chrome size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Chrome</span>
             </button>
             <button className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-all border border-muted">
                <Github size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">GitHub</span>
             </button>
          </div>
        </motion.div>

        <p className="text-center text-[10px] font-bold opacity-40 uppercase tracking-widest">
          New to the network? <Link to="/signup" className="text-cyan-400 hover:text-accent transition-colors">Create Identity</Link>
        </p>

        <div className="flex justify-center pt-8 opacity-20">
           <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border border-muted">
              <ShieldCheck size={14} className="text-cyan-400" />
              <span className="text-[8px] font-bold uppercase tracking-widest">Quantum Secure Endpoint</span>
           </div>
        </div>
      </div>
    </div>
  );
}
