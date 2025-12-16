import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-geek-accent rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-geek-secondary rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 z-10 relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-geek-accent font-mono text-sm tracking-wider mb-4 block">
              FULL STACK DEVELOPER
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Hola, soy Efren.
              <span className="block text-gray-400">Construyo ideas.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl">
              Construyo aplicaciones web y móviles con Laravel, Spring Boot, React y React Native para llevar ideas a producción sin sacrificar la calidad del código.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-geek-accent text-geek-dark font-bold rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 group"
            >
              Trabajemos juntos
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="px-8 py-4 border border-gray-700 text-gray-300 font-medium rounded-lg hover:border-geek-accent hover:text-geek-accent transition-all flex items-center justify-center gap-2"
            >
              <Code2 size={20} />
              Ver proyectos
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
