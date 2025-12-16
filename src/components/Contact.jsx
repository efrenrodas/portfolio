import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Gracias por tu mensaje. Te contactaré pronto.");
  };

  return (
    <section id="contact" className="py-20 bg-geek-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center justify-center gap-3">
            <span className="text-geek-accent">04.</span> ¿Qué sigue?
          </h2>
          
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Trabajemos Juntos
          </h3>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Actualmente estoy buscando nuevas oportunidades para colaborar en proyectos SaaS y desarrollo de productos. Si tienes una idea o simplemente quieres saludar, ¡mi bandeja de entrada está abierta!
          </p>

          <div className="grid md:grid-cols-2 gap-12 text-left max-w-3xl mx-auto">
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white mb-4">Envíame un mensaje</h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-mono text-geek-accent mb-2">Nombre</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-geek-gray border border-gray-700 rounded-lg p-3 text-white focus:border-geek-accent focus:outline-none transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-mono text-geek-accent mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-geek-gray border border-gray-700 rounded-lg p-3 text-white focus:border-geek-accent focus:outline-none transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-mono text-geek-accent mb-2">Mensaje</label>
                  <textarea 
                    id="message" 
                    rows="4"
                    className="w-full bg-geek-gray border border-gray-700 rounded-lg p-3 text-white focus:border-geek-accent focus:outline-none transition-colors"
                    placeholder="Hola, me gustaría hablar sobre..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-geek-accent text-geek-dark font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  Enviar Mensaje
                  <Send size={18} />
                </button>
              </form>
            </div>

            <div className="flex flex-col justify-center space-y-8">
              <div className="bg-geek-gray p-6 rounded-xl border border-gray-800 text-center">
                <Mail size={40} className="text-geek-secondary mx-auto mb-4" />
                <h4 className="text-lg font-bold text-white mb-2">Email Directo</h4>
                <a href="mailto:efren@example.com" className="text-geek-accent hover:underline">
                  efren@example.com
                </a>
              </div>
              
              <div className="text-center">
                <p className="text-gray-400 mb-4">También puedes encontrarme en:</p>
                <div className="flex justify-center gap-6">
                  <a href="#" className="text-gray-400 hover:text-geek-accent transition-colors">LinkedIn</a>
                  <a href="#" className="text-gray-400 hover:text-geek-accent transition-colors">GitHub</a>
                  <a href="#" className="text-gray-400 hover:text-geek-accent transition-colors">Twitter</a>
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
