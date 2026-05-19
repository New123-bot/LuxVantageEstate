import { Hero } from '@/src/components/Hero';
import { Stats } from '@/src/components/Stats';
import { PropertyCard } from '@/src/components/PropertyCard';
import { properties } from '@/src/data/mock';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, ShieldCheck, Zap, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <Stats />

      {/* Featured Properties Section */}
      <section className="py-32 px-6 md:px-12 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] -z-10 rounded-full" />
        
        <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase">Curated Collections</h2>
            <h3 className="text-5xl md:text-7xl font-display font-bold leading-tight">
               ARCHITECTURAL <br /> <span className="italic font-light opacity-80">MASTERPIECES</span>
            </h3>
          </div>
          <Link to="/discover" className="group flex items-center gap-4 text-sm font-bold tracking-widest uppercase py-4 border-b border-accent/30 hover:border-accent transition-all">
            EXPLORE ALL ASSETS <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="max-w-[1400px] mx-auto px-4">
           <Swiper
             modules={[Pagination, Autoplay, EffectCoverflow]}
             effect={'coverflow'}
             grabCursor={true}
             centeredSlides={true}
             slidesPerView={'auto'}
             coverflowEffect={{
               rotate: 0,
               stretch: 0,
               depth: 100,
               modifier: 2.5,
               slideShadows: false,
             }}
             pagination={{ clickable: true }}
             autoplay={{ delay: 3000, disableOnInteraction: false }}
             className="pb-20"
             breakpoints={{
               320: { slidesPerView: 1 },
               768: { slidesPerView: 2 },
               1024: { slidesPerView: 3 },
             }}
           >
             {properties.map((prop) => (
               <SwiperSlide key={prop.id} className="max-w-md">
                 <PropertyCard property={prop} />
               </SwiperSlide>
             ))}
           </Swiper>
        </div>
      </section>

      {/* AI Features Showcase */}
      <section className="py-32 px-6 md:px-12 bg-secondary border-y border-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="space-y-8">
             <h2 className="text-sm font-bold tracking-[0.4em] text-accent uppercase">The Intelligence Layer</h2>
             <h3 className="text-4xl md:text-6xl font-display font-bold leading-tight">
                AI Powered <br /> Property Acquisition
             </h3>
             <p className="text-xl opacity-60 font-light leading-relaxed">
               Our neural networks analyze billions of data points—from global migration trends to micro-market volatility—giving you an unfair advantage in luxury real estate.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               {[
                 { icon: Cpu, name: 'Neural Valuation', desc: 'Real-time asset pricing based on 450+ signals.' },
                 { icon: ShieldCheck, name: 'Smart Assurance', desc: 'Automated legal validation and escrow.' },
                 { icon: Globe2, name: 'Global Insight', desc: 'Predictive modeling for emerging districts.' },
                 { icon: Zap, name: 'Instant Liquid', desc: 'Tokenized fractional ownership ready.' }
               ].map((feat, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-2xl glass border border-muted flex items-center justify-center text-accent">
                      <feat.icon size={24} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold">{feat.name}</h4>
                      <p className="text-xs opacity-40">{feat.desc}</p>
                    </div>
                 </div>
               ))}
             </div>
           </div>

           <div className="relative group">
              <div className="absolute inset-0 bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative glass border border-muted rounded-[3rem] overflow-hidden p-4">
                 <img 
                   src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                   className="w-full h-full object-cover rounded-[2.5rem] opacity-70 group-hover:opacity-100 transition-opacity duration-700" 
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="glass p-8 rounded-full border border-accent/20 animate-pulse">
                       <Cpu size={64} className="text-accent" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Agent / Concierge */}
      <section className="py-24 px-6 md:px-12 bg-primary transition-colors">
         <div className="max-w-7xl mx-auto glass border border-muted rounded-[3rem] p-12 lg:p-24 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 space-y-8">
               <h3 className="text-4xl md:text-6xl font-display font-bold">Experience the Vantage Concierge</h3>
               <p className="opacity-60 text-lg font-light italic">
                 "Our mission is to bypass the ordinary. We don't just sell properties; we curate future lifestyles for the most discerning individuals on earth."
               </p>
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" />
                  </div>
                  <div>
                    <h5 className="font-bold">EARA VANCE</h5>
                    <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">Global Executive Director</p>
                  </div>
               </div>
               <button className="bg-primary dark:bg-white text-white dark:text-black px-10 py-4 rounded-2xl font-bold hover:bg-accent dark:hover:bg-accent dark:hover:text-black transition-all border border-muted">
                  SCHEDULE PRIVATE CONSULTATION
               </button>
            </div>
            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=800" className="rounded-2xl border border-muted" />
               <img src="https://images.unsplash.com/photo-1600607687940-4e5a994270b2?auto=format&fit=crop&q=80&w=800" className="rounded-2xl mt-8 border border-muted" />
            </div>
         </div>
      </section>
    </div>
  );
}
