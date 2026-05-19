import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Map as MapIcon, Grid, List as ListIcon, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { properties } from '@/src/data/mock';
import { PropertyCard } from '@/src/components/PropertyCard';
import { cn } from '@/src/lib/utils';

export default function Discovery() {
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Futuristic', 'Luxury', 'Modern', 'Minimalist'];

  const filteredProperties = properties.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-primary min-h-screen transition-colors">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
           <div className="space-y-4">
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full w-fit">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cyan-400">Index Live</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-sans font-black leading-tight tracking-tighter">
                DISCOVER <br /> 
                <span className="text-stroke">NEW HORIZONS</span>
              </h1>
              <p className="opacity-40 max-w-md font-bold text-xs uppercase tracking-widest">Browse through our curated index of high-value assets across global prime districts.</p>
           </div>
           
           <div className="flex flex-wrap items-center gap-4">
              <div className="flex glass border border-muted rounded-2xl p-1">
                 <button 
                   onClick={() => setView('grid')}
                   className={cn("p-3 rounded-xl transition-all", view === 'grid' ? "bg-primary dark:bg-white text-white dark:text-black" : "hover:bg-black/5 dark:hover:bg-white/5")}
                 >
                   <Grid size={20} />
                 </button>
                 <button 
                   onClick={() => setView('map')}
                   className={cn("p-3 rounded-xl transition-all", view === 'map' ? "bg-primary dark:bg-white text-white dark:text-black" : "hover:bg-black/5 dark:hover:bg-white/5")}
                 >
                   <MapIcon size={20} />
                 </button>
              </div>
              <button className="flex items-center gap-2 px-6 py-4 glass border border-muted rounded-2xl font-bold text-xs tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/10 transition-all">
                 <SlidersHorizontal size={18} /> FILTERS
              </button>
           </div>
        </div>

        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row items-center gap-6">
           <div className="w-full md:w-1/3 relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:text-accent transition-colors" size={20} />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assets, districts..."
                className="w-full glass border border-muted rounded-3xl py-5 px-16 focus:outline-none focus:border-accent transition-all text-lg font-light"
              />
           </div>
           <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full border text-xs font-bold tracking-widest uppercase transition-all duration-300",
                    activeCategory === cat 
                      ? "bg-accent border-accent text-black scale-110 shadow-[0_0_15px_rgba(34,211,238,0.3)]" 
                      : "border-muted opacity-40 hover:opacity-100 hover:border-accent/40"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        {/* Main Content Area */}
        <div className="relative">
           <AnimatePresence mode="wait">
             {view === 'grid' ? (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {filteredProperties.map((prop) => (
                    <PropertyCard key={prop.id} property={prop} />
                  ))}
                  {filteredProperties.length === 0 && (
                    <div className="col-span-full py-24 text-center space-y-4">
                       <div className="w-24 h-24 mx-auto glass rounded-full flex items-center justify-center opacity-20">
                          <Search size={40} />
                       </div>
                       <h3 className="text-2xl font-display">No assets found matching your criteria.</h3>
                       <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className="text-accent underline">Reset all filters</button>
                    </div>
                  )}
                </motion.div>
             ) : (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-[70vh] rounded-[3rem] glass overflow-hidden relative"
                >
                   {/* Simulated Map */}
                   <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                      <div className="relative w-full h-full">
                         <img 
                           src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
                           className="w-full h-full object-cover grayscale opacity-40" 
                         />
                         {/* Map Pins */}
                         {properties.map((p, i) => (
                           <motion.div
                             key={p.id}
                             initial={{ scale: 0 }}
                             animate={{ scale: 1 }}
                             transition={{ delay: i * 0.1 }}
                             className="absolute group"
                             style={{ 
                               top: `${20 + (i * 25)}%`, 
                               left: `${15 + (i * 30)}%` 
                             }}
                           >
                              <div className="relative">
                                 <div className="w-12 h-12 rounded-full glass border-accent flex items-center justify-center cursor-pointer hover:bg-accent hover:text-black transition-all">
                                    <MapIcon size={16} />
                                 </div>
                                 <div className="absolute top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 p-4 rounded-2xl w-48 border border-white/10 backdrop-blur-xl pointer-events-none">
                                    <img src={p.image} className="w-full h-24 object-cover rounded-lg mb-2" />
                                    <p className="text-xs font-bold">{p.title}</p>
                                    <p className="text-accent text-[10px]">{p.price}</p>
                                 </div>
                              </div>
                           </motion.div>
                         ))}
                      </div>
                   </div>
                   
                   {/* Map Floating List Overlay */}
                   <div className="absolute right-8 top-8 bottom-8 w-80 h-full max-h-[calc(100%-4rem)] overflow-y-auto space-y-4 no-scrollbar">
                      {filteredProperties.map((p) => (
                         <div key={p.id} className="glass rounded-2xl p-4 flex gap-4 hover:border-accent/40 transition-colors cursor-pointer">
                            <img src={p.image} className="w-20 h-20 rounded-xl object-cover" />
                            <div className="flex flex-col justify-center">
                               <h4 className="text-sm font-bold truncate">{p.title}</h4>
                               <p className="text-accent text-xs font-bold">{p.price}</p>
                               <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter">{p.beds} Beds • {p.sqft} sqft</p>
                            </div>
                         </div>
                      ))}
                   </div>
                </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
