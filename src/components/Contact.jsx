import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Contactez-nous</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Une question ou une demande spéciale ? Notre équipe est à votre disposition pour préparer votre séjour.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="space-y-8 flex flex-col"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-grow">
              <div className="bg-hotel-green-50/50 p-6 rounded-2xl flex items-start gap-4 border border-hotel-green-100 transition-all hover:bg-hotel-green-50 hover:shadow-md hover:-translate-y-1">
                <MapPin className="text-hotel-green-600 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Adresse</h4>
                  <p className="text-slate-600 font-light text-sm">123 Avenue des Champs,<br/>75008 Paris, France</p>
                </div>
              </div>
              <div className="bg-hotel-green-50/50 p-6 rounded-2xl flex items-start gap-4 border border-hotel-green-100 transition-all hover:bg-hotel-green-50 hover:shadow-md hover:-translate-y-1">
                <Phone className="text-hotel-green-600 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Téléphone</h4>
                  <p className="text-slate-600 font-light text-sm">+33 1 23 45 67 89</p>
                </div>
              </div>
              <div className="bg-hotel-green-50/50 p-6 rounded-2xl flex items-start gap-4 border border-hotel-green-100 transition-all hover:bg-hotel-green-50 hover:shadow-md hover:-translate-y-1">
                <Mail className="text-hotel-green-600 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email</h4>
                  <p className="text-slate-600 font-light text-sm">contact@emeraudehotel.fr</p>
                </div>
              </div>
              <div className="bg-hotel-green-50/50 p-6 rounded-2xl flex items-start gap-4 border border-hotel-green-100 transition-all hover:bg-hotel-green-50 hover:shadow-md hover:-translate-y-1">
                <Clock className="text-hotel-green-600 mt-1" size={24} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Horaires</h4>
                  <p className="text-slate-600 font-light text-sm">Réception ouverte 24/7</p>
                </div>
              </div>
            </div>

            <div className="h-64 bg-slate-200 rounded-2xl overflow-hidden shadow-inner relative flex items-center justify-center border border-slate-200 group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Map Background" 
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-xl z-10 flex items-center gap-3">
                <MapPin className="text-hotel-green-600" />
                <span className="font-bold text-slate-800">Émeraude Hôtel Paris</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 h-full"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Envoyez-nous un message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nom complet</label>
                  <input type="text" id="name" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-hotel-green-500 focus:border-hotel-green-500 transition-colors bg-slate-50 focus:bg-white outline-none" placeholder="Jean Dupont" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-hotel-green-500 focus:border-hotel-green-500 transition-colors bg-slate-50 focus:bg-white outline-none" placeholder="jean@exemple.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Sujet</label>
                <input type="text" id="subject" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-hotel-green-500 focus:border-hotel-green-500 transition-colors bg-slate-50 focus:bg-white outline-none" placeholder="Demande de réservation" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea id="message" rows="5" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-hotel-green-500 focus:border-hotel-green-500 transition-colors bg-slate-50 focus:bg-white outline-none resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button type="button" className="w-full bg-hotel-green-600 hover:bg-hotel-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-1 mt-2">
                Envoyer le message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
