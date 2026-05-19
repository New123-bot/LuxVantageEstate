import { motion } from 'motion/react';
import { ArrowUpRight, Bed, Bath, Maximize, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Property } from '@/src/data/mock';
import { cn } from '@/src/lib/utils';

export function PropertyCard({ property, className }: { property: Property; className?: string; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("group relative flex flex-col glass rounded-3xl overflow-hidden", className)}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
        
        <button className="absolute top-4 right-4 p-2.5 rounded-full glass hover:bg-cyan-400 hover:text-black transition-all">
          <Heart size={18} />
        </button>

        <div className="absolute top-4 left-4">
          <span className="bg-cyan-400/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-cyan-400/20 text-cyan-400">
            {property.category}
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
           <Link to={`/property/${property.id}`} className="flex items-center justify-center gap-2 w-full py-3 bg-primary dark:bg-white text-white dark:text-black border border-muted rounded-xl font-bold text-sm tracking-tight hover:bg-cyan-400 dark:hover:bg-cyan-400 transition-colors">
             PROPOSAL PROTOCOL <ArrowUpRight size={16} />
           </Link>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-display font-bold group-hover:text-cyan-400 transition-colors capitalize">
              {property.title}
            </h3>
            <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest">
               {property.location}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-black">{property.price}</p>
          </div>
        </div>

        <div className="flex justify-between py-4 border-y border-muted opacity-80 text-[10px] font-bold tracking-widest uppercase">
          <div className="flex items-center gap-1.5">
            <span className="text-cyan-400 underline decoration-cyan-400/20 underline-offset-4">{property.beds} BEDS</span>
          </div>
          <div className="flex items-center gap-1.5">
             <span className="text-cyan-400 underline decoration-cyan-400/20 underline-offset-4">{property.baths} BATHS</span>
          </div>
          <div className="flex items-center gap-1.5">
             <span className="text-cyan-400 underline decoration-cyan-400/20 underline-offset-4">{property.sqft} SQFT</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <img src={property.agent.image} className="w-6 h-6 rounded-full object-cover" />
            <span className="text-[10px] font-medium opacity-50">{property.agent.name}</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-accent">
            <Star size={10} fill="currentColor" />
            <span>{property.stats.views} VIEWS</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
