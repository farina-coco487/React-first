import React from 'react';
import { Hotel } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:pr-8"
          >
             <div className="flex items-center gap-2 mb-6">
               <Hotel className="h-8 w-8 text-hotel-green-500" />
               <span className="font-bold text-2xl text-white">Émeraude<span className="text-hotel-green-500">Hôtel</span></span>
             </div>
             <p className="text-sm font-light leading-relaxed">
               Votre refuge de luxe au cœur de la ville. Offrant des expériences inoubliables depuis 1998. Venez découvrir le vrai sens de l'hospitalité.
             </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
             <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Liens Rapides</h4>
             <ul className="space-y-4 font-light text-sm">
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors flex items-center gap-2">Accueil</a></li>
               <li><a href="#tarifs" className="hover:text-hotel-green-400 transition-colors flex items-center gap-2">Chambres & Suites</a></li>
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors flex items-center gap-2">Restaurant & Bar</a></li>
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors flex items-center gap-2">Spa & Bien-être</a></li>
             </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
             <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Légal</h4>
             <ul className="space-y-4 font-light text-sm">
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors">Politique de confidentialité</a></li>
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors">Conditions générales</a></li>
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors">Mentions légales</a></li>
               <li><a href="#" className="hover:text-hotel-green-400 transition-colors">Politique d'annulation</a></li>
             </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
             <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Suivez-nous</h4>
             <div className="flex gap-4 mb-8">
               <a href="#" className="bg-slate-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-hotel-green-600 text-white transition-all transform hover:-translate-y-1 hover:shadow-lg font-bold text-sm">
                 FB
               </a>
               <a href="#" className="bg-slate-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-hotel-green-600 text-white transition-all transform hover:-translate-y-1 hover:shadow-lg font-bold text-sm">
                 IG
               </a>
               <a href="#" className="bg-slate-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-hotel-green-600 text-white transition-all transform hover:-translate-y-1 hover:shadow-lg font-bold text-sm">
                 TW
               </a>
             </div>
             <p className="text-sm font-light leading-relaxed">
               Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives.
             </p>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pt-8 border-t border-slate-800 text-sm font-light text-center flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p>&copy; {new Date().getFullYear()} Émeraude Hôtel. Tous droits réservés.</p>
          <p className="flex items-center gap-1">Designé avec <span className="text-hotel-green-500">♥</span> et Tailwind CSS.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
