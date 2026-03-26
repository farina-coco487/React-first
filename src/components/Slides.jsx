import React from 'react';
import { Wifi, Coffee, Tv, MonitorPlay } from 'lucide-react';
import { motion } from 'framer-motion';

const rooms = [
  {
    title: 'Chambre Classique',
    price: '120€',
    desc: 'Un espace douillet et élégant avec vue sur les jardins. Parfait pour un court séjour.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800',
    amenities: [<Wifi size={18} />, <Tv size={18} />]
  },
  {
    title: 'Suite Supérieure',
    price: '250€',
    desc: 'Profitez d\'un salon séparé, d\'un lit king-size et d\'une salle de bain en marbre avec baignoire.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    featured: true,
    amenities: [<Wifi size={18} />, <Coffee size={18} />, <MonitorPlay size={18} />]
  },
  {
    title: 'Suite Signature',
    price: '450€',
    desc: 'Le summum du luxe. Vue panoramique, terrasse privée et service d\'étage dédié 24/7.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800',
    amenities: [<Wifi size={18} />, <Coffee size={18} />, <MonitorPlay size={18} />]
  }
];

const Slides = () => {
  return (
    <section id="tarifs" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Nos Tarifs & Chambres</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Choisissez l'espace parfait pour votre séjour. Chaque chambre est conçue pour vous offrir un confort inégalé.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border ${room.featured ? 'border-hotel-green-500 shadow-xl' : 'border-slate-100'}`}
            >
              <div className="group h-full flex flex-col transition-transform duration-300 hover:-translate-y-2">
                {room.featured && (
                  <div className="absolute top-4 right-4 bg-hotel-green-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow">
                    Le plus populaire
                  </div>
                )}
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={room.image} 
                    alt={room.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{room.title}</h3>
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-baseline mb-4">
                    <span className="text-3xl font-extrabold text-slate-900">{room.price}</span>
                    <span className="text-slate-500 ml-1">/nuit</span>
                  </div>
                  
                  <p className="text-slate-600 mb-6 font-light leading-relaxed flex-grow">{room.desc}</p>
                  
                  <div className="flex items-center gap-4 mb-8 text-hotel-green-600">
                    {room.amenities.map((icon, i) => (
                      <div key={i} className="bg-hotel-green-50 p-2.5 rounded-full shadow-sm">
                        {icon}
                      </div>
                    ))}
                  </div>
                  
                  <button className={`w-full py-3.5 rounded-full font-bold transition-colors shadow-md ${room.featured ? 'bg-hotel-green-600 hover:bg-hotel-green-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}>
                    Choisir cette chambre
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slides;
