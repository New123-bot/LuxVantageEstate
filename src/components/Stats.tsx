import { motion } from 'motion/react';

export function Stats() {
  const stats = [
    { label: 'ASSETS MANAGED', value: '$24.8B', sub: '+12.5% YoY' },
    { label: 'GLOBAL DISTRICTS', value: '142', sub: 'In 24 Countries' },
    { label: 'ACTIVE INVESTORS', value: '18.5K', sub: 'Verified Tier 1' },
    { label: 'SMART CONTRACTS', value: '45K+', sub: 'Instant Closures' },
  ];

  return (
    <section className="py-24 px-6 md:px-12 border-y border-muted bg-primary transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-2"
          >
             <span className="opacity-40 text-[10px] font-bold tracking-[0.3em] uppercase">{stat.label}</span>
             <h2 className="text-4xl md:text-5xl font-sans font-black glow-text">{stat.value}</h2>
             <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-tighter">{stat.sub}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
