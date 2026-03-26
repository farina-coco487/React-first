import React from 'react';
import { CalendarCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative pt-20 pb-32 flex content-center items-center justify-center min-h-[85vh] overflow-hidden">
      <div 
        className="absolute top-0 w-full h-full bg-center bg-cover"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c6a4d14cece2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&q=80')"
        }}
      >
        <span id="blackOverlay" className="w-full h-full absolute opacity-40 bg-slate-900"></span>
      </div>
      
      <div className="container relative mx-auto px-4 z-10 pt-16">
        <div className="items-center flex flex-wrap">
          <div className="w-full lg:w-8/12 px-4 mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white font-bold text-4xl sm:text-5xl lg:text-7xl drop-shadow-xl leading-tight"
            >
              Votre oasis de paix au <span className="text-hotel-green-400">cœur de la verdure</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mt-6 text-lg sm:text-2xl text-slate-100 drop-shadow max-w-2xl mx-auto font-light"
            >
              Découvrez le confort absolu dans nos chambres luxueuses, savourez une cuisine gastronomique et détendez-vous dans notre spa primé. Une expérience inoubliable vous attend.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-12 flex flex-col sm:flex-row justify-center gap-4"
            >
              <button className="bg-hotel-green-600 hover:bg-hotel-green-500 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
                <CalendarCheck size={22} />
                Réserver un séjour
              </button>
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 font-bold px-8 py-4 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1 hover:border-white">
                <MapPin size={22} />
                Découvrir l'emplacement
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full overflow-hidden">
        <svg className="fill-current text-slate-50 w-full h-12 sm:h-24" preserveAspectRatio="none" viewBox="0 0 1440 74" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 24L60 32C120 40 240 56 360 56C480 56 600 40 720 32C840 24 960 24 1080 32C1200 40 1320 56 1380 64L1440 72V74H1380C1320 74 1200 74 1080 74C960 74 840 74 720 74C600 74 480 74 360 74C240 74 120 74 60 74H0V24Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
