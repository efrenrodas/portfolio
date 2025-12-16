import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: "MiFactura",
    description: "Sistema de facturación electrónica completo. Permite a pequeñas empresas gestionar sus facturas, clientes y productos de manera eficiente, cumpliendo con normativas fiscales.",
    tags: ["Laravel", "Vue.js", "MySQL", "API REST"],
    links: {
      demo: "#",
      github: "#"
    }
  },
  {
    title: "MiAsistencia",
    description: "Plataforma para la gestión de asistencia de personal. Incluye reportes detallados, gestión de turnos y una app móvil para marcaje con geolocalización.",
    tags: ["Spring Boot", "React Native", "PostgreSQL", "Docker"],
    links: {
      demo: "#",
      github: "#"
    }
  },
  {
    title: "Open Source Exp",
    description: "Colección de experimentos y contribuciones open source. Librerías de utilidad, componentes UI y herramientas de desarrollo.",
    tags: ["Node.js", "TypeScript", "NPM"],
    links: {
      demo: "#",
      github: "#"
    }
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-geek-gray p-8 rounded-xl border border-gray-800 hover:border-geek-accent transition-colors group"
    >
      <div className="flex justify-between items-start mb-6">
        <Folder size={40} className="text-geek-accent" />
        <div className="flex gap-4">
          <a href={project.links.github} className="text-gray-400 hover:text-geek-accent transition-colors">
            <Github size={20} />
          </a>
          <a href={project.links.demo} className="text-gray-400 hover:text-geek-accent transition-colors">
            <ExternalLink size={20} />
          </a>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-white group-hover:text-geek-accent transition-colors">
        {project.title}
      </h3>
      
      <p className="text-gray-400 mb-6 leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-3 mt-auto">
        {project.tags.map((tag, i) => (
          <span key={i} className="text-xs font-mono text-geek-accent/80 bg-geek-accent/10 px-3 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-geek-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-geek-accent">02.</span> Proyectos Destacados
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
