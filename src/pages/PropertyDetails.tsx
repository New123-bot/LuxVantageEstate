import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { properties } from '@/src/data/mock';
import { ArrowLeft, Share2, Heart, Maximize, Bed, Bath, Wind, Zap, Shield, Cpu, Calendar, MapPin, Star, ArrowUpRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id) || properties[0];

  return (
    <div className="bg-primary min-h-screen transition-colors">
      {/* Hero Gallery Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          <SwiperSlide>
            <img src={property.image} className="w-full h-full object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://images.unsplash.com/photo-1600607687940-4e5a994270b2?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
          </SwiperSlide>
        </Swiper>

        {/* Floating Actions */}
        <div className="absolute top-32 left-6 md:left-12 z-20">
           <Link to="/discover" className="glass border border-muted p-3 rounded-full flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 transition-all">
              <ArrowLeft size={24} />
           </Link>
        </div>

        <div className="absolute bottom-12 left-6 md:left-12 z-20 space-y-6">
           <div className="flex gap-2">
              {property.tags.map(tag => (
                <span key={tag} className="glass border border-accent/20 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-accent">
                  {tag}
                </span>
              ))}
           </div>
           <h1 className="text-5xl md:text-8xl font-display font-bold leading-none tracking-tighter text-white">{property.title}</h1>
           <div className="flex items-center gap-8 text-lg font-light text-gray-300">
              <div className="flex items-center gap-2"><MapPin className="text-accent" size={20} /> {property.location}</div>
              <div className="text-2xl font-bold text-accent">{property.price}</div>
           </div>
        </div>

        <div className="absolute top-32 right-6 md:right-12 z-20 flex flex-col gap-4">
           <button className="glass border border-muted p-4 rounded-full hover:bg-accent hover:text-black transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]"><Heart size={24} /></button>
           <button className="glass border border-muted p-4 rounded-full hover:bg-accent hover:text-black transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]"><Share2 size={24} /></button>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent pointer-events-none" />
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 grid grid-cols-1 lg:grid-cols-3 gap-24">
         <div className="lg:col-span-2 space-y-24">
            
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { icon: Bed, value: property.beds, label: 'BEDROOMS' },
                 { icon: Bath, value: property.baths, label: 'BATHROOMS' },
                 { icon: Maximize, value: `${property.sqft} SQFT`, label: 'LIVING AREA' },
                 { icon: Calendar, value: '2025', label: 'BUILT YEAR' },
               ].map((stat, i) => (
                 <div key={i} className="glass border border-muted rounded-[2rem] p-8 flex flex-col items-center text-center gap-3">
                    <stat.icon className="text-accent" size={32} />
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{stat.label}</span>
                 </div>
               ))}
            </div>

            {/* Description */}
            <div className="space-y-6">
               <h3 className="text-3xl font-display font-bold">Property Intel</h3>
               <p className="text-xl opacity-60 font-light leading-relaxed">
                 {property.description}
                 <br /><br />
                 Designed for the visionaries of tomorrow, this asset integrates biophilic structural components with adaptive AI environmental grids. Every square inch has been optimized for peak performance and sensory wellness.
               </p>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-12">
               <h3 className="text-3xl font-display font-bold">Technological Infrastructure</h3>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {['Quantum Security', 'Neuro-Sync Air', 'Adaptive Mesh', 'Zero Energy Grid', 'Private Vertiport', 'Hydro-Living Pod'].map((amenity, i) => (
                    <div key={i} className="flex items-center gap-4 glass border border-muted p-6 rounded-2xl group hover:border-accent/40 transition-all">
                       <div className="w-10 h-10 rounded-xl glass border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                          <Cpu size={20} />
                       </div>
                       <span className="font-bold text-sm tracking-tight">{amenity}</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* Floor Plan Placeholder */}
            <div className="space-y-12">
               <div className="flex justify-between items-end">
                  <h3 className="text-3xl font-display font-bold">Spatial Architecture</h3>
                  <button className="text-accent font-bold text-xs tracking-widest border-b border-accent px-2 py-1">GENERATE 3D TOUR</button>
               </div>
               <div className="glass border border-muted rounded-[3rem] aspect-video flex items-center justify-center relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1599380589444-f1a27df7efc4?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-30 blur-sm group-hover:blur-0 transition-all duration-700" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                     <span className="opacity-40 font-bold uppercase tracking-[0.4em] text-sm">Level 01 Grid Layout</span>
                     <button className="bg-accent text-black px-8 py-3 rounded-full font-bold text-sm shadow-[0_0_20px_rgba(34,211,238,0.4)]">VIEW BLUEPRINT</button>
                  </div>
               </div>
            </div>
         </div>

         {/* Sidebar Inquiry Card */}
         <div className="relative">
            <div className="sticky top-32 glass border border-accent/20 rounded-[2.5rem] p-8 space-y-8 shadow-[0_0_50px_rgba(0,245,255,0.1)]">
               <div className="space-y-2">
                  <h4 className="text-sm font-bold opacity-40 uppercase tracking-[0.2em]">Acquisition Management</h4>
                  <div className="flex items-center gap-4">
                     <img src={property.agent.image} className="w-14 h-14 rounded-full border-2 border-accent" />
                     <div>
                        <h5 className="font-bold text-lg">{property.agent.name}</h5>
                        <p className="text-xs text-accent uppercase tracking-widest font-bold">{property.agent.role}</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="h-px bg-muted opacity-20" />
                  <div className="flex justify-between items-center text-sm">
                     <span className="opacity-40 font-medium">Estimated Taxes</span>
                     <span className="font-bold">$142,000 /yr</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                     <span className="opacity-40 font-medium">Security Fees</span>
                     <span className="font-bold">$24,500 /mo</span>
                  </div>
                  <div className="h-px bg-muted opacity-20" />
               </div>

               <form className="space-y-4">
                  <input placeholder="Full Name" className="w-full glass border border-muted rounded-xl py-4 px-6 focus:border-accent outline-none" />
                  <input placeholder="Email Protocol" className="w-full glass border border-muted rounded-xl py-4 px-6 focus:border-accent outline-none" />
                  <textarea placeholder="Your Intentions..." rows={4} className="w-full glass border border-muted rounded-xl py-4 px-6 focus:border-accent outline-none resize-none" />
                  <button className="w-full bg-accent text-black font-extrabold py-5 rounded-2xl tracking-widest uppercase hover:bg-white hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent/20">
                     INITIATE PROTOCOL
                  </button>
               </form>

               <p className="text-[10px] opacity-40 text-center leading-relaxed font-bold tracking-widest uppercase">
                  Encrypted communication. <br />
                  Verified identity required for viewing.
               </p>
            </div>
         </div>
      </section>

      {/* Similar Properties slider could go here */}
      <section className="py-24 bg-black/5 dark:bg-zinc-950 px-6 md:px-12 border-t border-muted">
         <div className="max-w-7xl mx-auto space-y-12">
            <h3 className="text-3xl font-display font-bold">Similar High-Value Assets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {properties.slice(0, 3).map(p => (
                 <div key={p.id} className="relative group rounded-3xl overflow-hidden glass border-muted h-80">
                    <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                       <div>
                          <h4 className="text-xl font-bold">{p.title}</h4>
                          <p className="text-accent font-bold mt-1 uppercase tracking-widest text-xs">{p.price}</p>
                       </div>
                       <Link to={`/property/${p.id}`} className="w-10 h-10 rounded-full glass border border-muted flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                          <ArrowUpRight size={20} />
                       </Link>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
