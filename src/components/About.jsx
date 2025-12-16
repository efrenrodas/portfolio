import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, Globe, Cpu } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-geek-dark relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-geek-accent">01.</span> Sobre mí
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                Soy un <span className="text-geek-accent">Full Stack Developer</span> que disfruta meterse en frontend y backend por igual. Me enfoco en crear APIs claras, manejar bases de datos SQL/SQLite/MySQL y desplegar soluciones que resuelven problemas reales.
              </p>
              <p>
                He liderado y contribuido a proyectos de ticketing, facturación electrónica, apps móviles con sincronización offline y plataformas educativas.
              </p>
              <p>
                Me importa que el código sea limpio, mantenible y útil. Siempre estoy aprendiendo, probando nuevas herramientas y mejorando proyectos ya lanzados. Busco colaborar con equipos que amen construir productos SaaS y compartir buenas prácticas.
              </p>
            </div>

            <div className="bg-geek-gray p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Terminal size={20} className="text-geek-secondary" />
                Siempre aprendiendo
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Globe className="text-geek-accent mt-1" size={18} />
                  <div>
                    <h4 className="font-medium text-white">Frontend Moderno</h4>
                    <p className="text-sm text-gray-400">Explorando nuevas features de React y optimización de rendimiento.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Database className="text-geek-accent mt-1" size={18} />
                  <div>
                    <h4 className="font-medium text-white">Arquitectura Backend</h4>
                    <p className="text-sm text-gray-400">Diseño de microservicios y patrones escalables.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="text-geek-accent mt-1" size={18} />
                  <div>
                    <h4 className="font-medium text-white">DevOps</h4>
                    <p className="text-sm text-gray-400">Mejorando pipelines de CI/CD y orquestación de contenedores.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
