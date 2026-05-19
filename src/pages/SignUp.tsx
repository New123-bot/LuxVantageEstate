import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-6 relative overflow-hidden transition-colors">
      {/* Background Decor */}
      <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 group mb-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rotate-45"></div>
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">LUX<span className="text-cyan-400">.</span></span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tighter uppercase">IDENTITY <br /><span className="text-stroke">GENESIS</span></h1>
          <p className="opacity-40 text-xs font-bold uppercase tracking-[0.2em]">Begin your journey into the futuristic real estate index</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-10 rounded-[2.5rem] space-y-6"
        >
          <div className="space-y-4">
             <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="FULL IDENTITY NAME" 
                className="w-full glass rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-cyan-400 transition-all text-xs font-bold tracking-widest uppercase"
              />
            </div>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="email" 
                placeholder="COMMUNICATION PROTOCOL (EMAIL)" 
                className="w-full glass rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-cyan-400 transition-all text-xs font-bold tracking-widest uppercase"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input 
                type="password" 
                placeholder="ESTABLISH SECURITY KEY" 
                className="w-full glass rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-cyan-400 transition-all text-xs font-bold tracking-widest uppercase"
              />
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-start gap-3 group">
                <input type="checkbox" id="terms" className="mt-1" />
                <label htmlFor="terms" className="text-[9px] font-bold opacity-40 uppercase tracking-widest leading-relaxed cursor-pointer group-hover:text-primary transition-colors">
                   I AGREE TO THE <span className="text-cyan-400">AETHER GOVERNANCE MODALities</span> AND NEURAL PRIVACY TERMS.
                </label>
             </div>
          </div>

          <button className="w-full py-5 bg-cyan-400 text-black rounded-2xl font-black text-sm tracking-[0.2em] uppercase hover:bg-primary dark:hover:bg-white hover:text-white dark:hover:text-black hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(34,211,238,0.3)] flex items-center justify-center gap-2">
             CREATE IDENTITY <Zap size={18} />
          </button>
        </motion.div>

        <p className="text-center text-[10px] font-bold opacity-40 uppercase tracking-widest">
          Already have encrypted access? <Link to="/signin" className="text-cyan-400 hover:text-accent transition-colors">Login Portal</Link>
        </p>

        <div className="flex flex-col items-center gap-4 pt-4 opacity-30">
           <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border border-muted">
              <ShieldCheck size={14} className="text-cyan-400" />
              <span className="text-[8px] font-bold uppercase tracking-widest">Biometric Validation Active</span>
           </div>
        </div>
      </div>
    </div>
  );
}
