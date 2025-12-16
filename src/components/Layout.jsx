import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-geek-dark text-gray-200 font-sans selection:bg-geek-accent selection:text-geek-dark">
      <header className="fixed top-0 w-full z-50 bg-geek-dark/80 backdrop-blur-md border-b border-geek-gray">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-mono font-bold text-geek-accent">
            &lt;Efren /&gt;
          </a>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-geek-accent transition-colors">Sobre mí</a>
            <a href="#projects" className="hover:text-geek-accent transition-colors">Proyectos</a>
            <a href="#skills" className="hover:text-geek-accent transition-colors">Skills</a>
            <a href="#contact" className="hover:text-geek-accent transition-colors">Contacto</a>
          </div>
        </nav>
      </header>

      <main className="flex-grow pt-20">
        {children}
      </main>

      <footer className="bg-geek-gray py-8 border-t border-gray-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 font-mono">
            © {new Date().getFullYear()} Efren. Built with React & Tailwind.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-geek-accent transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-geek-accent transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:contact@example.com" className="text-gray-400 hover:text-geek-accent transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
